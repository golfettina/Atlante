package io.github.golfettina.atlante

import android.content.Context
import android.net.Uri
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URI
import java.security.MessageDigest

data class Exercise(
    val id: Int,
    val slug: String,
    val name: String,
    val description: String,
    val equipment: List<String>,
    val primaryMuscles: List<String>,
    val secondaryMuscles: List<String>,
    val tutorial: List<String>,
    val video: String,
    val thumbnail: String,
    val metadataFile: String,
    val equipmentTaxonomy: List<String>,
    val equipmentCategory: String,
    val durationSeconds: Double
)

/** Free MP4 catalog. File and network loaders are blocking; call from a worker thread. */
class ExerciseLibrary private constructor(
    val exercises: List<Exercise>,
    private val source: Source
) {
    private sealed interface Source {
        data class Remote(val base: URI) : Source
        data class Assets(val root: String) : Source
    }
    companion object {
        const val CATALOG_URL = "https://golfettina.github.io/Atlante/catalog.json"

        fun loadRemote(url: String = CATALOG_URL): ExerciseLibrary {
            val catalogUri = URI(url)
            require(catalogUri.scheme == "https" || catalogUri.scheme == "http") { "Unsupported catalog URL" }
            val connection = catalogUri.toURL().openConnection() as HttpURLConnection
            connection.connectTimeout = 15000
            connection.readTimeout = 15000
            return try {
                check(connection.responseCode in 200..299) { "Catalog HTTP ${connection.responseCode}" }
                fromJson(connection.inputStream.bufferedReader(Charsets.UTF_8).use { it.readText() }, connection.url.toURI().toString())
            } finally { connection.disconnect() }
        }

        fun fromJson(json: String, catalogUrl: String): ExerciseLibrary =
            ExerciseLibrary(parse(json), Source.Remote(URI(catalogUrl)))

        /** Copy catalog.json and selected Esercizi folders beneath src/main/assets/atlante. */
        fun fromAssets(context: Context, root: String = "atlante"): ExerciseLibrary {
            val folder = root.trim('/')
            val catalog = if (folder.isEmpty()) "catalog.json" else "$folder/catalog.json"
            val json = context.assets.open(catalog).bufferedReader(Charsets.UTF_8).use { it.readText() }
            return ExerciseLibrary(parse(json), Source.Assets(folder))
        }

        private fun strings(obj: JSONObject, field: String): List<String> {
            val array: JSONArray = obj.optJSONArray(field) ?: return emptyList()
            return (0 until array.length()).map { array.getString(it) }
        }

        private fun parse(json: String): List<Exercise> {
            val list = JSONObject(json).getJSONArray("exercises")
            return (0 until list.length()).map { i ->
                val row = list.getJSONObject(i)
                Exercise(row.getInt("id"), row.getString("slug"), row.getString("name"),
                    row.getString("description"), strings(row,"equipment"), strings(row,"primary_muscles"),
                    strings(row,"secondary_muscles"), strings(row,"tutorial"), row.getString("video"),
                    row.getString("thumbnail"), row.getString("metadata_file"), strings(row,"equipment_taxonomy"),
                    row.optString("equipment_category"), row.getDouble("duration_seconds"))
            }
        }
    }

    fun exercise(id: Int): Exercise? = exercises.firstOrNull { it.id == id }
    fun exercise(slug: String): Exercise? = exercises.firstOrNull { it.slug.equals(slug, true) }
    fun filter(query: String = "", primary: List<String> = emptyList(), secondary: List<String> = emptyList(),
               equipment: List<String> = emptyList()): List<Exercise> {
        fun matches(keys: List<String>, values: List<String>) = keys.isEmpty() || keys.any { key -> values.any { it.equals(key, true) } }
        return exercises.filter {
            val gear = it.equipment + it.equipmentTaxonomy + it.equipmentCategory
            val searchable = (listOf(it.name, it.slug, it.description) + gear + it.primaryMuscles + it.secondaryMuscles).joinToString(" ")
            searchable.contains(query.trim(), true) && matches(primary, it.primaryMuscles) && matches(secondary, it.secondaryMuscles) && matches(equipment, gear)
        }
    }

    fun remoteVideoURL(exercise: Exercise): String? =
        (source as? Source.Remote)?.base?.resolve(exercise.video)?.toString()
    fun remoteThumbnailURL(exercise: Exercise): String? =
        (source as? Source.Remote)?.base?.resolve(exercise.thumbnail)?.toString()
    fun remoteMetadataURL(exercise: Exercise): String? =
        (source as? Source.Remote)?.base?.resolve(exercise.metadataFile)?.toString()

    /** Local Android assets are copied to cache because VideoView requires a seekable file URI.
     *  Must be called off the main thread. No paid assets are downloaded or bundled.
     */
    fun videoUri(context: Context, exercise: Exercise): Uri {
        return when (val from = source) {
            is Source.Remote -> Uri.parse(from.base.resolve(exercise.video).toString())
            is Source.Assets -> {
                require(!exercise.video.startsWith("/") && ".." !in exercise.video.split('/'))
                val relative = listOf(from.root,exercise.video).filter { it.isNotEmpty() }.joinToString("/")
                val key = MessageDigest.getInstance("SHA-256").digest(relative.toByteArray()).joinToString("") { "%02x".format(it) }
                val dir = File(context.cacheDir, "atlante").apply { mkdirs() }
                val file = File(dir, "$key.mp4")
                synchronized(ExerciseLibrary::class.java) {
                    if (!file.exists()) {
                        val temp = File.createTempFile("clip-", ".tmp", dir)
                        try {
                            context.assets.open(relative).use { input -> temp.outputStream().use { output -> input.copyTo(output) } }
                            check(temp.renameTo(file)) { "Could not cache Atlante video" }
                        } finally { temp.delete() }
                    }
                }
                Uri.fromFile(file)
            }
        }
    }
}

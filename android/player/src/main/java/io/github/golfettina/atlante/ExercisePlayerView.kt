package io.github.golfettina.atlante

import android.content.Context
import android.graphics.Color
import android.util.AttributeSet
import android.view.Gravity
import android.widget.FrameLayout
import android.widget.MediaController
import android.widget.TextView
import android.widget.VideoView
import java.util.concurrent.Executors

/** Standard Android View, also usable inside Compose AndroidView. Call bind on the UI thread. */
class ExercisePlayerView @JvmOverloads constructor(
    context: Context, attrs: AttributeSet? = null
) : FrameLayout(context, attrs) {
    private val video = VideoView(context)
    private val message = TextView(context).apply {
        gravity = Gravity.CENTER
        setTextColor(Color.WHITE)
        setBackgroundColor(0x99000000.toInt())
        visibility = GONE
    }
    private var generation = 0
    private var current: Triple<Exercise,ExerciseLibrary,Boolean>? = null

    init {
        addView(video, LayoutParams(LayoutParams.MATCH_PARENT,LayoutParams.MATCH_PARENT,Gravity.CENTER))
        addView(message, LayoutParams(LayoutParams.MATCH_PARENT,LayoutParams.WRAP_CONTENT,Gravity.CENTER))
        val controls = MediaController(context)
        controls.setAnchorView(video)
        video.setMediaController(controls)
        video.setOnErrorListener { _, _, _ -> showError("Video unavailable"); true }
    }

    fun bind(exercise: Exercise, library: ExerciseLibrary, autoplay: Boolean = true) {
        current = Triple(exercise,library,autoplay)
        val ticket = ++generation
        video.stopPlayback()
        message.text = "Loading video…"
        message.visibility = VISIBLE
        video.contentDescription = exercise.name + " demonstration"
        // Shared worker; generation token prevents late callbacks from replacing a newer clip.
        worker.execute {
            try {
                val uri = library.videoUri(context.applicationContext,exercise)
                post {
                    if (ticket != generation) return@post
                    video.setOnPreparedListener { player ->
                        if (ticket == generation) {
                            player.isLooping = true
                            player.setVolume(0f,0f)
                            message.visibility = GONE
                            if (autoplay) video.start()
                        }
                    }
                    video.setVideoURI(uri)
                }
            } catch (error: Exception) {
                post { if (ticket == generation) showError(error.localizedMessage ?: "Video unavailable") }
            }
        }
    }

    fun pause() { video.pause() }
    fun play() { video.start() }
    fun release() { generation++; current = null; video.stopPlayback(); message.visibility = GONE }
    private fun showError(text: String) { message.text = text; message.visibility = VISIBLE }

    override fun onDetachedFromWindow() {
        generation++
        video.stopPlayback()
        super.onDetachedFromWindow()
    }
    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        current?.let { (exercise,library,autoplay) -> bind(exercise,library,autoplay) }
    }
    private companion object { val worker = Executors.newSingleThreadExecutor() }
}

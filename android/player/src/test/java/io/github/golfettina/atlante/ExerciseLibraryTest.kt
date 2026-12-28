package io.github.golfettina.atlante

import org.junit.Assert.*
import org.junit.Test

class ExerciseLibraryTest {
    @Test fun realCatalogAndFilters() {
        val json = javaClass.getResourceAsStream("/catalog.json")!!.bufferedReader().use { it.readText() }
        val library = ExerciseLibrary.fromJson(json, ExerciseLibrary.CATALOG_URL)
        assertEquals(22, library.exercises.size)
        val press = library.exercise(1619892959)!!
        assertEquals(press,library.exercise("dumbbell-flat-bench-press"))
        assertEquals(listOf("Chest"),press.primaryMuscles)
        assertTrue("Triceps" in press.secondaryMuscles)
        assertEquals(3,press.tutorial.size)
        assertEquals(listOf(1619892959),library.filter(primary=listOf("Chest"),equipment=listOf("Dumbbells")).map { it.id })
        assertTrue(press in library.filter(secondary=listOf("Triceps")))
        assertTrue(library.filter(equipment=listOf("Machine")).any { it.id == 1191123342 })
        assertEquals("https://golfettina.github.io/Atlante/Esercizi/1619892959/1619892959.mp4",library.remoteVideoURL(press))
        assertEquals("https://golfettina.github.io/Atlante/Esercizi/1619892959/metadata.json",library.remoteMetadataURL(press))
        assertNull(library.exercise(-1))
    }
}

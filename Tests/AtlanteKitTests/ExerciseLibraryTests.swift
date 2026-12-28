import XCTest
@testable import AtlanteKit

final class ExerciseLibraryTests: XCTestCase {
    func testRealCatalogAndFilters() async throws {
        let url = try XCTUnwrap(Bundle.module.url(forResource: "catalog", withExtension: "json"))
        let library = try await ExerciseLibrary.load(from: url)
        XCTAssertEqual(library.exercises.count, 22)
        let press = try XCTUnwrap(library.exercise(id: 1619892959))
        XCTAssertEqual(press, library.exercise(slug: "dumbbell-flat-bench-press"))
        XCTAssertEqual(press.primaryMuscles, ["Chest"])
        XCTAssertTrue(press.secondaryMuscles.contains("Triceps"))
        XCTAssertEqual(press.tutorial.count, 3)
        XCTAssertEqual(library.filter(primary: ["Chest"], equipment: ["Dumbbells"]).map(\.id), [1619892959])
        XCTAssertTrue(library.filter(secondary: ["Triceps"]).contains(press))
        XCTAssertTrue(library.filter(equipment: ["Machine"]).contains { $0.id == 1191123342 })
        XCTAssertTrue(library.filter(query: "bench").contains(press))
        XCTAssertTrue(library.videoURL(for: press).isFileURL)
        XCTAssertTrue(library.videoURL(for: press).path.hasSuffix("/Esercizi/1619892959/1619892959.mp4"))
        let remote = try ExerciseLibrary(data: Data(contentsOf: url), baseURL: URL(string: "https://golfettina.github.io/Atlante/")!)
        XCTAssertEqual(remote.videoURL(for: press).absoluteString, "https://golfettina.github.io/Atlante/Esercizi/1619892959/1619892959.mp4")
        XCTAssertEqual(remote.metadataURL(for: press).absoluteString, "https://golfettina.github.io/Atlante/Esercizi/1619892959/metadata.json")
        XCTAssertNil(remote.exercise(id: -1))
    }

    func testMalformedCatalog() {
        XCTAssertThrowsError(try ExerciseLibrary(data: Data("{}".utf8), baseURL: URL(fileURLWithPath: "/tmp")))
    }
}

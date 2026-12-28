import Foundation

public struct Exercise: Codable, Identifiable, Hashable, Sendable {
    public let id: Int
    public let slug: String
    public let name: String
    public let description: String
    public let equipment: [String]
    public let primaryMuscles: [String]
    public let secondaryMuscles: [String]
    public let tutorial: [String]
    public let video: String
    public let thumbnail: String
    public let metadataFile: String
    public let equipmentTaxonomy: [String]?
    public let equipmentCategory: String?
    public let difficulty: String?
    public let movementPattern: [String]?
    public let durationSeconds: Double
    public let width: Int
    public let height: Int
    public let fps: Int

    private enum CodingKeys: String, CodingKey {
        case id, slug, name, description, equipment, tutorial, video, thumbnail, difficulty, width, height, fps
        case primaryMuscles = "primary_muscles", secondaryMuscles = "secondary_muscles"
        case equipmentTaxonomy = "equipment_taxonomy", equipmentCategory = "equipment_category"
        case movementPattern = "movement_pattern", durationSeconds = "duration_seconds", metadataFile = "metadata_file"
    }
}

public struct ExerciseLibrary: Sendable {
    public static let catalogURL = URL(string: "https://golfettina.github.io/Atlante/catalog.json")!
    public let exercises: [Exercise]
    public let baseURL: URL
    private struct Catalog: Decodable { let exercises: [Exercise] }

    public init(data: Data, baseURL: URL) throws {
        self.exercises = try JSONDecoder().decode(Catalog.self, from: data).exercises
        self.baseURL = baseURL
    }

    /// The catalog's parent folder must preserve the relative exercise file paths.
    public static func load(from url: URL = catalogURL) async throws -> Self {
        if url.isFileURL {
            return try Self(data: Data(contentsOf: url), baseURL: url.deletingLastPathComponent())
        }
        let (data, response) = try await URLSession.shared.data(from: url)
        guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
            throw URLError(.badServerResponse)
        }
        return try Self(data: data, baseURL: (http.url ?? url).deletingLastPathComponent())
    }

    public func exercise(id: Int) -> Exercise? { exercises.first { $0.id == id } }
    public func exercise(slug: String) -> Exercise? { exercises.first { $0.slug.caseInsensitiveCompare(slug) == .orderedSame } }

    public func filter(query: String = "", primary: [String] = [], secondary: [String] = [], equipment: [String] = []) -> [Exercise] {
        func matches(_ wanted: [String], _ values: [String]) -> Bool {
            wanted.isEmpty || wanted.contains { key in values.contains { $0.caseInsensitiveCompare(key) == .orderedSame } }
        }
        let query = query.trimmingCharacters(in: .whitespacesAndNewlines)
        return exercises.filter { exercise in
            let gear = exercise.equipment + (exercise.equipmentTaxonomy ?? []) + [exercise.equipmentCategory].compactMap { $0 }
            let searchable = ([exercise.name, exercise.slug, exercise.description] + gear + exercise.primaryMuscles + exercise.secondaryMuscles).joined(separator: " ")
            return (query.isEmpty || searchable.localizedCaseInsensitiveContains(query)) && matches(primary, exercise.primaryMuscles) && matches(secondary, exercise.secondaryMuscles) && matches(equipment, gear)
        }
    }

    public func videoURL(for exercise: Exercise) -> URL { resolve(exercise.video) }
    public func thumbnailURL(for exercise: Exercise) -> URL { resolve(exercise.thumbnail) }
    public func metadataURL(for exercise: Exercise) -> URL { resolve(exercise.metadataFile) }

    private func resolve(_ path: String) -> URL {
        // appendingPathComponent retains the catalog-relative layout for both local and hosted data.
        baseURL.appendingPathComponent(path)
    }
}

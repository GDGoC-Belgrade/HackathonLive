import { beforeEach, describe, expect, it, vi } from "vitest";

import { GET } from "@/app/api/mentors/route";
import type { Mentor } from "@/lib/types/mentors";

vi.mock("@/db/queries/mentors", () => ({
  getActiveHackathonMentors: vi.fn(),
}));

import { getActiveHackathonMentors } from "@/db/queries/mentors";

const mockGetMentors = vi.mocked(getActiveHackathonMentors);

const mockMentors: Mentor[] = [
  {
    id: 1,
    hackathonId: 1,
    name: "Ana Anić",
    role: "Backend Engineer",
    company: "Acme",
    bio: "Node.js and Postgres",
    imageUrl: null,
    linkedinUrl: "https://www.linkedin.com/in/ana-anic",
    phoneNumber: null,
    email: "ana@example.com",
    eventRoles: ["mentor", "speaker"],
    projectUrls: ["https://example.com/project-1", "https://example.com/project-2"],
  },
  {
    id: 2,
    hackathonId: 1,
    name: "Marko Marković",
    role: "Frontend Engineer",
    company: null,
    bio: null,
    imageUrl: "https://example.com/marko.png",
    linkedinUrl: null,
    phoneNumber: "+381601234567",
    email: null,
    eventRoles: ["jury"],
    projectUrls: null,
  },
];

describe("GET /api/mentors", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("returns mentors for active hackathon", async () => {
    mockGetMentors.mockResolvedValue(mockMentors);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual(mockMentors);
  });

  it("returns linkedinUrl for each mentor, null when missing", async () => {
    mockGetMentors.mockResolvedValue(mockMentors);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data[0].linkedinUrl).toBe("https://www.linkedin.com/in/ana-anic");
    expect(data[1]).toHaveProperty("linkedinUrl", null);
  });

  it("returns all event roles for each mentor", async () => {
    mockGetMentors.mockResolvedValue(mockMentors);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data[0].eventRoles).toEqual(["mentor", "speaker"]);
    expect(data[1].eventRoles).toEqual(["jury"]);
  });

  it("returns project links for each mentor, null when missing", async () => {
    mockGetMentors.mockResolvedValue(mockMentors);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data[0].projectUrls).toEqual([
      "https://example.com/project-1",
      "https://example.com/project-2",
    ]);
    expect(data[1]).toHaveProperty("projectUrls", null);
  });

  it("returns null for missing email", async () => {
    mockGetMentors.mockResolvedValue(mockMentors);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data[1]).toHaveProperty("email", null);
  });

  it("returns empty array when active hackathon has no mentors", async () => {
    mockGetMentors.mockResolvedValue([]);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual([]);
  });

  it("returns 404 when no active hackathon", async () => {
    mockGetMentors.mockResolvedValue(null);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(404);
    expect(data).toEqual({
      error: {
        code: "NO_ACTIVE_HACKATHON",
        message: "No active hackathon found",
      },
    });
  });

  it("returns 500 on unexpected error", async () => {
    mockGetMentors.mockRejectedValue(new Error("DB connection failed"));

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data).toEqual({
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "Internal server error",
      },
    });
  });
});
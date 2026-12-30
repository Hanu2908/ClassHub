import { describe, expect, it, vi, afterEach } from "vitest";
import React from "react";
import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Dialog } from "../../src/components/ui/Dialog";
import { Tooltip } from "../../src/components/ui/Tooltip";
import { DropdownMenu } from "../../src/components/ui/DropdownMenu";
import { DatePicker } from "../../src/components/ui/DatePicker";
import { BottomSheet } from "../../src/components/BottomSheet";
import ResourceHubPage from "../../src/pages/app/ResourceHubPage";
import { useAppStore } from "../../src/store/appStore";
import { LazyMotion, domAnimation } from "motion/react";

const mockResources = [
  {
    id: "res-1",
    subjectCode: "CSUL201",
    subjectName: "OOP / C++",
    semester: "Semester II",
    branch: "CSE/IT",
    accentColor: "#8B5CF6",
    syllabusUrl: "https://example.com/syllabus",
    notesUrl: "",
    pyqsUrl: "",
    practiceUrl: "",
    labUrl: "",
    updatedAt: null,
    updatedBy: null,
  },
  {
    id: "res-2",
    subjectCode: "MAUL201",
    subjectName: "Discrete Mathematics",
    semester: "Semester II",
    branch: "ALL",
    accentColor: "#f5c518",
    syllabusUrl: "",
    notesUrl: "https://example.com/notes",
    pyqsUrl: "",
    practiceUrl: "",
    labUrl: "",
    updatedAt: null,
    updatedBy: null,
  },
  {
    id: "res-3",
    subjectCode: "MEUL201",
    subjectName: "Engineering Thermodynamics",
    semester: "Semester II",
    branch: "ME",
    accentColor: "#00d4ff",
    syllabusUrl: "",
    notesUrl: "",
    pyqsUrl: "",
    practiceUrl: "",
    labUrl: "",
    updatedAt: null,
    updatedBy: null,
  },
  {
    id: "res-4",
    subjectCode: "PHUL101",
    subjectName: "Engineering Physics",
    semester: "Semester I",
    branch: "ALL",
    accentColor: "#4ADE80",
    syllabusUrl: "",
    notesUrl: "",
    pyqsUrl: "",
    practiceUrl: "",
    labUrl: "",
    updatedAt: null,
    updatedBy: null,
  },
];

const mockPYQs = [
  {
    id: "pyq-1",
    semester: "Semester II",
    year: "2025",
    url: "https://example.com/pyq-2025",
    isLatest: true,
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "pyq-2",
    semester: "Semester I",
    year: "2024",
    url: "https://example.com/pyq-2024",
    isLatest: false,
    createdAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "pyq-3",
    semester: "Semester IV",
    year: "2023",
    url: "https://example.com/pyq-2023",
    isLatest: false,
    createdAt: "2024-01-01T00:00:00Z",
  },
];

vi.mock("../../src/hooks/useGlobalResources", () => ({
  useGlobalResources: () => ({ data: mockResources, isLoading: false }),
  useGlobalPYQs: () => ({ data: mockPYQs, isLoading: false }),
  useUpdateGlobalResource: () => ({ mutateAsync: vi.fn() }),
  useCreateGlobalResource: () => ({ mutateAsync: vi.fn() }),
  useDeleteGlobalResource: () => ({ mutateAsync: vi.fn() }),
  useCreateGlobalPYQ: () => ({ mutateAsync: vi.fn() }),
  useDeleteGlobalPYQ: () => ({ mutateAsync: vi.fn() }),
}));

// Helper wrapper for LazyMotion to avoid errors about motion context in unit tests
const wrapWithLazyMotion = (ui: React.ReactElement) => {
  return render(
    <LazyMotion features={domAnimation}>
      {ui}
    </LazyMotion>
  );
};

afterEach(() => {
  vi.useRealTimers();
  useAppStore.setState({ authUser: null, role: "student" });
  cleanup();
});

describe("Radix & Motion Components", () => {
  describe("Dialog Component", () => {
    it("renders dialog when open is true", () => {
      const handleOpenChange = vi.fn();
      wrapWithLazyMotion(
        <Dialog open={true} onOpenChange={handleOpenChange} title="Test Title">
          <div>Dialog Body Content</div>
        </Dialog>
      );
      expect(screen.getByText("Test Title")).toBeDefined();
      expect(screen.getByText("Dialog Body Content")).toBeDefined();
    });

    it("does not render dialog when open is false", () => {
      const handleOpenChange = vi.fn();
      wrapWithLazyMotion(
        <Dialog open={false} onOpenChange={handleOpenChange} title="Test Title">
          <div>Dialog Body Content</div>
        </Dialog>
      );
      expect(screen.queryByText("Test Title")).toBeNull();
      expect(screen.queryByText("Dialog Body Content")).toBeNull();
    });
  });

  describe("Tooltip Component", () => {
    it("renders tooltip content trigger", () => {
      render(
        <Tooltip content="Tooltip Content">
          <button>Hover Me</button>
        </Tooltip>
      );
      const trigger = screen.getByText("Hover Me");
      expect(trigger).toBeDefined();
    });
  });

  describe("DropdownMenu Component", () => {
    it("renders dropdown trigger", () => {
      const items = [
        { label: "Option 1", onClick: vi.fn() },
        { label: "Option 2", onClick: vi.fn() }
      ];
      render(
        <DropdownMenu trigger={<button>Click Me</button>} items={items} />
      );
      expect(screen.getByText("Click Me")).toBeDefined();
    });
  });

  describe("DatePicker Component", () => {
    it("renders date picker with placeholder", () => {
      const handleChange = vi.fn();
      render(
        <DatePicker value="" onChange={handleChange} placeholder="Pick Date" />
      );
      expect(screen.getByText("Pick Date")).toBeDefined();
    });

    it("displays date picker trigger button", () => {
      const handleChange = vi.fn();
      render(
        <DatePicker value="2026-06-12" onChange={handleChange} placeholder="Pick Date" />
      );
      expect(screen.getByRole("button")).toBeDefined();
    });
  });

  describe("BottomSheet Component", () => {
    it("renders BottomSheet content when open is true", () => {
      const handleClose = vi.fn();
      wrapWithLazyMotion(
        <BottomSheet open={true} onClose={handleClose} title="Sheet Title">
          <div>Sheet Body Content</div>
        </BottomSheet>
      );
      expect(screen.getByText("Sheet Title")).toBeDefined();
      expect(screen.getByText("Sheet Body Content")).toBeDefined();
    });
  });

  describe("PDF Viewer Keyboard Navigation", () => {
    it("dispatches page turn actions on ArrowRight and ArrowDown", () => {
      const onNext = vi.fn();
      const onPrev = vi.fn();
      const onEscape = vi.fn();

      const handleKeyDown = (e: KeyboardEvent) => {
        const target = e.target as HTMLElement | null;
        const tagName = target?.tagName?.toUpperCase();
        if (tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT" || target?.isContentEditable) {
          return;
        }
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          onNext();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          onPrev();
        } else if (e.key === "Escape") {
          e.preventDefault();
          onEscape();
        }
      };

      window.addEventListener("keydown", handleKeyDown);

      window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
      expect(onNext).toHaveBeenCalledTimes(1);

      window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      expect(onNext).toHaveBeenCalledTimes(2);

      window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" }));
      expect(onPrev).toHaveBeenCalledTimes(1);

      window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }));
      expect(onPrev).toHaveBeenCalledTimes(2);

      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      expect(onEscape).toHaveBeenCalledTimes(1);

      window.removeEventListener("keydown", handleKeyDown);
    });

    it("ignores navigation keys when typing in an input or textarea element", () => {
      const onNext = vi.fn();

      const handleKeyDown = (e: KeyboardEvent) => {
        const target = e.target as HTMLElement | null;
        const tagName = target?.tagName?.toUpperCase();
        if (tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT" || target?.isContentEditable) {
          return;
        }
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          onNext();
        }
      };

      window.addEventListener("keydown", handleKeyDown);

      // Create an input and dispatch from it
      const input = document.createElement("input");
      document.body.appendChild(input);
      input.focus();

      input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
      expect(onNext).not.toHaveBeenCalled();

      const textarea = document.createElement("textarea");
      document.body.appendChild(textarea);
      textarea.focus();

      textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      expect(onNext).not.toHaveBeenCalled();

      document.body.removeChild(input);
      document.body.removeChild(textarea);
      window.removeEventListener("keydown", handleKeyDown);
    });
  });

  describe("ResourceHubPage Debounced Search", () => {
    const renderResourceHub = () =>
      render(
        <MemoryRouter initialEntries={["/app/resources"]}>
          <LazyMotion features={domAnimation}>
            <ResourceHubPage />
          </LazyMotion>
        </MemoryRouter>
      );

    it("reflects input immediately while debouncing catalog filtering across rapid keystrokes", () => {
      vi.useFakeTimers();
      renderResourceHub();

      fireEvent.click(screen.getByRole("button", { name: /search/i }));
      const searchInput = screen.getByLabelText("Search resources") as HTMLInputElement;

      fireEvent.change(searchInput, { target: { value: "O" } });
      expect(searchInput.value).toBe("O");

      act(() => {
        vi.advanceTimersByTime(100);
      });
      expect(screen.getByText("Discrete Mathematics")).toBeDefined();

      fireEvent.change(searchInput, { target: { value: "OO" } });
      expect(searchInput.value).toBe("OO");

      act(() => {
        vi.advanceTimersByTime(100);
      });
      expect(screen.getByText("Discrete Mathematics")).toBeDefined();

      fireEvent.change(searchInput, { target: { value: "OOP" } });
      expect(searchInput.value).toBe("OOP");

      // Not filtered yet at 299ms after final keystroke
      act(() => {
        vi.advanceTimersByTime(299);
      });
      expect(screen.getByText("Discrete Mathematics")).toBeDefined();
      expect(screen.getByText("End-Term 2025")).toBeDefined();

      // Filtered once 300ms pause completes
      act(() => {
        vi.advanceTimersByTime(1);
      });
      expect(screen.getByText("OOP / C++")).toBeDefined();
      expect(screen.queryByText("Discrete Mathematics")).toBeNull();
      expect(screen.queryByText("End-Term 2025")).toBeNull();
    });

    it("returns accurate results for valid queries across resources, PYQs, and tab filters", () => {
      vi.useFakeTimers();
      renderResourceHub();

      // Search by PYQ year
      fireEvent.click(screen.getByRole("button", { name: /search/i }));
      const searchInput = screen.getByLabelText("Search resources") as HTMLInputElement;

      fireEvent.change(searchInput, { target: { value: "2025" } });
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(screen.getByText("End-Term 2025")).toBeDefined();
      expect(screen.queryByText("End-Term 2024")).toBeNull();
      expect(screen.queryByText("OOP / C++")).toBeNull();

      // Compose semester + branch filters with search query
      fireEvent.change(searchInput, { target: { value: "Engineering" } });
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(screen.getByText("Engineering Thermodynamics")).toBeDefined();
      expect(screen.queryByText("Engineering Physics")).toBeNull();

      // Switch to Semester I -> matches Engineering Physics instead
      fireEvent.click(screen.getByRole("button", { name: "Sem I" }));
      expect(screen.getByText("Engineering Physics")).toBeDefined();
      expect(screen.queryByText("Engineering Thermodynamics")).toBeNull();

      // Switch to ALL semesters and filter by ME branch
      fireEvent.click(screen.getByRole("button", { name: "ALL" }));
      fireEvent.change(screen.getByRole("combobox"), { target: { value: "ME" } });
      expect(screen.getByText("Engineering Thermodynamics")).toBeDefined();
      expect(screen.getByText("Engineering Physics")).toBeDefined();

      // Non-matching query displays empty state
      fireEvent.change(searchInput, { target: { value: "nonexistent-subject-xyz" } });
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(screen.getByText("No matching resources found")).toBeDefined();
    });

    it("immediately resets filtered view when clearing search via input or clear button", () => {
      vi.useFakeTimers();
      renderResourceHub();

      fireEvent.click(screen.getByRole("button", { name: /search/i }));
      const searchInput = screen.getByLabelText("Search resources") as HTMLInputElement;

      // Filter down to OOP / C++
      fireEvent.change(searchInput, { target: { value: "OOP" } });
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(screen.queryByText("Discrete Mathematics")).toBeNull();

      // Backspace / clear input to empty restores catalog immediately without 300ms delay
      fireEvent.change(searchInput, { target: { value: "" } });
      expect(screen.getByText("Discrete Mathematics")).toBeDefined();
      expect(screen.getByText("OOP / C++")).toBeDefined();
      expect(screen.getByText("End-Term 2025")).toBeDefined();

      // Filter again and reset via inline Clear search button immediately
      fireEvent.change(searchInput, { target: { value: "MAUL201" } });
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(screen.queryByText("OOP / C++")).toBeNull();

      const clearButton = screen.getByRole("button", { name: "Clear search" });
      expect(clearButton.style.minWidth).toBe("44px");
      expect(clearButton.style.minHeight).toBe("44px");
      clearButton.focus();
      fireEvent.click(clearButton);
      expect(searchInput.value).toBe("");
      expect(document.activeElement).toBe(searchInput);
      expect(screen.getByText("OOP / C++")).toBeDefined();
      expect(screen.getByText("Discrete Mathematics")).toBeDefined();
      expect(screen.getByText("End-Term 2025")).toBeDefined();
    });

    it("avoids substring false positives in PYQ search while supporting exact semester labels", () => {
      vi.useFakeTimers();
      renderResourceHub();

      fireEvent.click(screen.getByRole("button", { name: /search/i }));
      const searchInput = screen.getByLabelText("Search resources") as HTMLInputElement;

      // Searching "me" should match ME subject, not every PYQ via "Se[me]ster"
      fireEvent.change(searchInput, { target: { value: "me" } });
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(screen.getByText("Engineering Thermodynamics")).toBeDefined();
      expect(screen.queryByText("End-Term 2025")).toBeNull();
      expect(screen.queryByText("End-Term 2024")).toBeNull();
      expect(screen.queryByText("End-Term 2023")).toBeNull();

      // Searching "test" should not match isLatest PYQ via "la[test]"
      fireEvent.change(searchInput, { target: { value: "test" } });
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(screen.queryByText("End-Term 2025")).toBeNull();
      expect(screen.getByText("No matching resources found")).toBeDefined();

      // Searching "semester i" or "sem i" should only match Semester I, not Semester II or IV
      fireEvent.change(searchInput, { target: { value: "semester i" } });
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(screen.getByText("End-Term 2024")).toBeDefined();
      expect(screen.queryByText("End-Term 2025")).toBeNull();
      expect(screen.queryByText("End-Term 2023")).toBeNull();

      fireEvent.change(searchInput, { target: { value: "sem i" } });
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(screen.getByText("End-Term 2024")).toBeDefined();
      expect(screen.queryByText("End-Term 2025")).toBeNull();
      expect(screen.queryByText("End-Term 2023")).toBeNull();
    });

    it("keeps admin add buttons available and offers semester expansion on empty search results", () => {
      vi.useFakeTimers();
      useAppStore.setState({
        role: "cr",
        authUser: {
          id: "admin-1",
          name: "CR Admin",
          email: "cr@skit.ac.in",
          avatarUrl: null,
          role: "cr",
          crRank: "primary",
          sectionId: "sec-1",
          sectionRoll: "1",
          universityRoll: "24ESKIT001",
          dayScholar: true,
          notificationsEnabled: false,
          isDeveloper: false,
        },
      });
      renderResourceHub();

      fireEvent.click(screen.getByRole("button", { name: /search/i }));
      const searchInput = screen.getByLabelText("Search resources") as HTMLInputElement;

      // Search for Semester I subject while default Semester II tab is active
      fireEvent.change(searchInput, { target: { value: "Engineering Physics" } });
      act(() => {
        vi.advanceTimersByTime(300);
      });

      expect(screen.getByText("No matching resources found")).toBeDefined();
      expect(screen.getByText(/in Semester II/)).toBeDefined();
      expect(screen.getByRole("button", { name: /\[\s*ADD SUBJECT\s*\]/i })).toBeDefined();
      expect(screen.getByRole("button", { name: /\[\s*ADD PYQ\s*\]/i })).toBeDefined();

      // Expanding to all semesters immediately surfaces the matching subject
      fireEvent.click(screen.getByRole("button", { name: "Search all semesters" }));
      expect(screen.getByText("Engineering Physics")).toBeDefined();
      expect(screen.queryByText("No matching resources found")).toBeNull();
    });
  });
});

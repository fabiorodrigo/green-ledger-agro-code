import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import MethodologyDetail from "@/pages/MethodologyDetail";

const methodology = {
  _id: "m1",
  code: "DC.MET.001",
  name: "Remoção de Carbono",
  version: "1.0",
  documents: [{ _id: "d1", originalName: "metodologia.pdf" }],
  versions: [],
  consultation: { id: "c1", status: "OPEN", commentCount: 0 },
};

const renderPage = (status: string, consultationStatus = "OPEN") => {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({
      ...methodology,
      status,
      consultation: { ...methodology.consultation, status: consultationStatus },
    }),
  });
  vi.stubGlobal("fetch", fetchMock);
  // jsdom has no IntersectionObserver, which the entrance animations use.
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  render(
      <LanguageProvider>
        <MemoryRouter initialEntries={["/metodologias/DC.MET.001"]}>
          <Routes>
            <Route path="/metodologias/:slug" element={<MethodologyDetail />} />
          </Routes>
        </MemoryRouter>
      </LanguageProvider>,
  );
  return fetchMock;
};

describe("MethodologyDetail", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("shows the document and the comment form during the consultation", async () => {
    const fetchMock = renderPage("PUBLIC_CONSULTATION");
    expect(await screen.findByText("Em consulta pública")).toBeInTheDocument();
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/public\/methodologies\/by-code\/DC\.MET\.001$/);
    expect(screen.getByRole("link", { name: /Visualizar/ })).toHaveAttribute(
      "href",
      expect.stringMatching(/\/public\/documents\/d1\/file$/),
    );
    expect(document.getElementById("consultation-content")).not.toBeNull();
    expect(screen.queryByText("Usar esta Metodologia")).toBeNull();
  });

  it("invites to use the methodology only once it is published", async () => {
    renderPage("PUBLISHED", "CLOSED");
    expect(await screen.findByText("Usar esta Metodologia")).toBeInTheDocument();
    expect(screen.getByText("Esta metodologia já passou por consulta pública.")).toBeInTheDocument();
    expect(screen.queryByText(/Esta metodologia está em consulta pública/)).toBeNull();
    expect(screen.queryByText("Em consulta pública")).toBeNull();
  });

  it.each([
    ["WITHDRAWN", "Metodologia retirada"],
    ["DEPRECATED", "Metodologia descontinuada"],
  ])("warns that a %s methodology cannot be used", async (status, label) => {
    renderPage(status, "CLOSED");
    expect(await screen.findByText(label)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Novos projetos não podem usar");
    expect(screen.queryByText("Usar esta Metodologia")).toBeNull();
  });
});

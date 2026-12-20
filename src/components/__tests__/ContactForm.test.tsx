import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ContactForm from "@/components/ContactForm";
import { LanguageProvider } from "@/i18n/LanguageContext";

const fillAndSend = () => {
  render(<LanguageProvider><ContactForm /></LanguageProvider>);
  const set = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  set("Nome", "Ana");
  set("E-mail", "ana@example.com");
  set("Assunto", "Registro");
  set("Mensagem", "Quero registrar um projeto.");
  fireEvent.click(screen.getByRole("button", { name: "Enviar Mensagem" }));
};

describe("ContactForm", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("envia os dados e só então confirma", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    fillAndSend();
    expect(await screen.findByRole("status")).toHaveTextContent("Mensagem enviada");
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toMatch(/\/public\/contact$/);
    expect(JSON.parse(init.body)).toEqual({
      name: "Ana", email: "ana@example.com", subject: "Registro",
      message: "Quero registrar um projeto.", honeypot: "",
    });
  });

  it.each([
    [503, "Não foi possível enviar"],
    [429, "Muitas tentativas"],
  ])("com erro %i avisa e mantém o texto digitado", async (status, text) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status })));
    fillAndSend();
    expect(await screen.findByRole("alert")).toHaveTextContent(text);
    expect(screen.getByLabelText("Mensagem")).toHaveValue("Quero registrar um projeto.");
  });

  it("avisa quando não há conexão", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    fillAndSend();
    expect(await screen.findByRole("alert")).toHaveTextContent("contato@greenledger.com.br");
  });
});

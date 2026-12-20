import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { sendContactMessage } from "@/hooks/usePublicAPI";
import { useLanguage } from "@/i18n/LanguageContext";

const EMPTY = { name: "", email: "", subject: "", message: "", honeypot: "" };

/** Contact form. The message goes by email to the team; nothing is stored. */
const ContactForm = () => {
  const { tr } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "rate-limited" | "failed">("idle");
  const sending = status === "sending";

  const field = (name: keyof typeof EMPTY) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    disabled: sending,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setStatus("sending");
    const result = await sendContactMessage(values);
    if (result === "sent") setValues(EMPTY);
    setStatus(result);
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-lg bg-secondary/10 border border-secondary/20 p-4">
        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
        <p className="text-sm text-primary">
          {tr(
            "Mensagem enviada. Obrigado pelo contato! Responderemos por e-mail.",
            "Message sent. Thank you for getting in touch! We will reply by email.",
            "Mensaje enviado. ¡Gracias por contactarnos! Responderemos por correo electrónico.",
          )}
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">{tr("Nome", "Name", "Nombre")}</Label>
          <Input {...field("name")} required maxLength={200} autoComplete="name" placeholder={tr("Seu nome", "Your name", "Su nombre")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-email">{tr("E-mail", "Email", "Correo electrónico")}</Label>
          <Input {...field("email")} type="email" required maxLength={254} autoComplete="email" placeholder={tr("seu@email.com", "your@email.com", "su@email.com")} />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="contact-subject">{tr("Assunto", "Subject", "Asunto")}</Label>
        <Input {...field("subject")} required maxLength={200} placeholder={tr("Ex.: Registro de projeto", "E.g.: Project registration", "Ej.: Registro de proyecto")} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="contact-message">{tr("Mensagem", "Message", "Mensaje")}</Label>
        <Textarea {...field("message")} required minLength={10} maxLength={5000} rows={5} placeholder={tr("Descreva seu projeto ou dúvida...", "Describe your project or question...", "Describa su proyecto o consulta...")} />
      </div>

      {/* Spam trap: invisible to people; the server drops messages that fill it. */}
      <div className="hidden" aria-hidden="true">
        <input {...field("honeypot")} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {(status === "failed" || status === "rate-limited") && (
        <p role="alert" className="text-sm text-destructive">
          {status === "rate-limited"
            ? tr(
                "Muitas tentativas. Aguarde um minuto e envie de novo.",
                "Too many attempts. Please wait a minute and try again.",
                "Demasiados intentos. Espere un minuto y vuelva a intentarlo.",
              )
            : tr(
                "Não foi possível enviar a mensagem. Tente de novo ou escreva para contato@greenledger.com.br.",
                "Your message could not be sent. Try again or write to contato@greenledger.com.br.",
                "No fue posible enviar el mensaje. Inténtelo de nuevo o escriba a contato@greenledger.com.br.",
              )}
        </p>
      )}

      <Button type="submit" disabled={sending} className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8">
        {sending ? tr("Enviando...", "Sending...", "Enviando...") : tr("Enviar Mensagem", "Send Message", "Enviar Mensaje")}
      </Button>
    </form>
  );
};

export default ContactForm;

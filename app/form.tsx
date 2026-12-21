import { z } from "zod";
import { useState } from "react";
export const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().email().max(254),
  company: z.string().max(140),
  subject: z.string().trim().min(2).max(140),
  budget: z.string().max(80),
  message: z.string().trim().min(10).max(4000),
  website: z.literal(""),
});
export default function Form({ l, subject }: { l: number; subject: string }) {
  const [state, set] = useState(0);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const result = schema.safeParse(
          Object.fromEntries(new FormData(e.currentTarget)),
        );
        if (!result.success) return set(3);
        set(1);
        try {
          const r = await fetch(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT!, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(result.data),
          });
          set(r.ok && (await r.json()).ok ? 2 : 4);
        } catch {
          set(4);
        }
      }}
    >
      {Object.keys(schema.shape).map((n, i) => (
        <label key={n} hidden={i === 6}>
          {
            [
              [
                "Nom et prénom",
                "Adresse électronique",
                "Organisation",
                "Nature de la demande",
                "Budget estimatif (facultatif)",
                "Message (10 caractères minimum)",
              ],
              [
                "Full name",
                "Email",
                "Company",
                "Request",
                "Estimated budget (optional)",
                "Message (10 characters minimum)",
              ],
            ][l][i]
          }
          {i === 5 ? (
            <textarea required minLength={10} name={n} />
          ) : (
            <input
              tabIndex={i === 6 ? -1 : 0}
              type={i === 1 ? "email" : "text"}
              required={[0, 1, 3].includes(i)}
              name={n}
              defaultValue={i === 3 ? subject : ""}
            />
          )}
        </label>
      ))}
      <button className="btn primary" disabled={state === 1 || state === 2}>
        {l ? "Send" : "Envoyer"}
      </button>
      <p role="status">
        {
          [
            [
              "",
              "Envoi…",
              "Message envoyé.",
              "Vérifiez les champs.",
              "Envoi impossible, réessayez.",
            ],
            [
              "",
              "Sending…",
              "Message sent.",
              "Check your entries.",
              "Unable to send, please retry.",
            ],
          ][l][state]
        }
      </p>
    </form>
  );
}

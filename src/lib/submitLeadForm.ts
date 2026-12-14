import { captureAndGetUtm, type UtmData } from "@/lib/utm";

export type SubmitLeadFormInput = {
  name: string;
  phone: string;
  messenger: string;
  comment: string;
  utm?: UtmData;
};

export async function submitLeadForm(input: SubmitLeadFormInput): Promise<boolean> {
  try {
    const utm = input.utm ?? captureAndGetUtm();

    const response = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...input,
        utm,
      }),
    });

    if (!response.ok) {
      const errorPayload = await response.json().catch(() => null);
      console.error("Form submission failed:", response.status, errorPayload);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Form submission failed:", error);
    return false;
  }
}
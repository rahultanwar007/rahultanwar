import { getLocaleFromPathname, stripLocalePrefix } from "@/lib/i18n/config";

export interface ContextualWhatsApp {
  label: string;
  message: string;
}

const KNOWN_PROJECT_TITLES: Record<string, string> = {
  "the-vow-atelier-ecommerce-cms": "The Vow Atelier",
};

function formatProjectSlugToTitle(slug: string): string {
  const known = KNOWN_PROJECT_TITLES[slug];
  if (known) return known;

  const words = slug
    .split("-")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1));

  return words.length > 0 ? words.join(" ") : "this project";
}

function getHindiContextualWhatsApp(basePath: string): ContextualWhatsApp {
  if (basePath === "/projects") {
    return {
      label: "प्रोजेक्ट के बारे में पूछें",
      message:
        "नमस्ते, मैंने आपका काम देखा और अपने बिज़नेस के लिए वेबसाइट बनवाना चाहता हूँ।",
    };
  }

  if (basePath === "/services") {
    return {
      label: "सेवाओं पर बात करें",
      message:
        "नमस्ते, मैं आपकी सेवाएँ देख रहा हूँ और सही विकल्प चुनने में मदद चाहता हूँ।",
    };
  }

  if (basePath === "/start") {
    return {
      label: "प्लानिंग में मदद चाहिए?",
      message:
        "नमस्ते, मैं साइट प्लानर देख रहा हूँ और अपने बिज़नेस की वेबसाइट पर बात करना चाहता हूँ।",
    };
  }

  if (basePath === "/check") {
    return {
      label: "मेरी वेबसाइट सुधारें",
      message:
        "नमस्ते, मैंने वेबसाइट हेल्थ चेक चलाया और अपनी साइट को बेहतर बनाने में मदद चाहता हूँ।",
    };
  }

  if (basePath === "/blog") {
    return {
      label: "सवाल पूछें",
      message:
        "नमस्ते, मैंने आपका लेख पढ़ा और अपनी बिज़नेस वेबसाइट के बारे में एक सवाल पूछना है।",
    };
  }

  if (basePath === "/about") {
    return {
      label: "नमस्ते कहें",
      message: "नमस्ते, मुझे अपने बिज़नेस की वेबसाइट के बारे में बात करनी है।",
    };
  }

  return {
    label: "WhatsApp पर बात करें",
    message: "नमस्ते, मुझे अपने बिज़नेस की वेबसाइट के बारे में बात करनी है।",
  };
}

export function getContextualWhatsApp(pathname: string): ContextualWhatsApp {
  const locale = getLocaleFromPathname(pathname);
  const normalized = (pathname || "/").split("?")[0].replace(/\/+$/, "") || "/";

  if (locale === "hi") {
    return getHindiContextualWhatsApp(stripLocalePrefix(normalized));
  }

  if (normalized.startsWith("/projects/")) {
    const slug = normalized.slice("/projects/".length).split("/")[0] ?? "";
    if (slug) {
      const projectTitle = formatProjectSlugToTitle(slug);
      return {
        label: "Want a site like this?",
        message: `Hi, I'd like a website similar to ${projectTitle}.`,
      };
    }
  }

  if (normalized === "/projects") {
    return {
      label: "Ask about a project",
      message: "Hi, I saw your work and would like a website for my business.",
    };
  }

  if (normalized === "/services") {
    return {
      label: "Discuss a service",
      message:
        "Hi, I'm looking at your services and would like help choosing what fits my business.",
    };
  }

  if (normalized === "/start") {
    return {
      label: "Need help planning?",
      message:
        "Hi, I'm using the site planner and would like to discuss my website idea.",
    };
  }

  if (normalized === "/check" || normalized.startsWith("/check/")) {
    return {
      label: "Fix my website",
      message:
        "Hi, I ran the Website Health Check and would like help improving my site.",
    };
  }

  if (normalized === "/blog" || normalized.startsWith("/blog/")) {
    return {
      label: "Ask a question",
      message:
        "Hi, I read your guide and have a question about my business website.",
    };
  }

  if (normalized === "/about") {
    return {
      label: "Say hello",
      message: "Hi, I'd like to chat about a website for my business.",
    };
  }

  return {
    label: "Chat on WhatsApp",
    message: "Hi, I'd like to discuss a website for my business.",
  };
}

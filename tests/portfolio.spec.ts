import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// The email row is a button that copies the address.
const copyEmailButton = (page: Page) =>
  page.getByRole("button", {
    name: "Copy email address rawalvarez731@gmail.com",
    exact: true,
  });

test("introduces Richard and links only the three approved websites", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Richard Álvarez",
  );
  await expect(
    page.getByText("Web Developer & AI Engineer", { exact: true }),
  ).toBeVisible();
  const websites = page.getByRole("region", { name: "Selected websites" });
  await expect(websites.getByRole("article")).toHaveCount(3);
  await expect(
    websites.getByRole("link", { name: /Jonah White/ }),
  ).toHaveAttribute("href", "https://www.jonahwhitepxp.com/");
  await expect(
    websites.getByRole("link", { name: /Joaquín Morales/ }),
  ).toHaveAttribute("href", "https://www.joaquinmoralesdp.com/");
  await expect(
    websites.getByRole("link", { name: /AirLogic/ }),
  ).toHaveAttribute("href", "https://airlogicchi.com/for-hvac-companies");
  await expect(page.locator('a[href^="https://"]')).toHaveCount(3);
  // The AirLogic line starts with the link to the offer on this site.
  await expect(
    websites.getByRole("article", { name: "AirLogic" }).locator("p"),
  ).toHaveText(
    "For HVAC companies: demo website with a request form, prices, an AI chat and a 3D house.",
  );
  await expect(
    websites.getByRole("link", { name: "For HVAC companies", exact: true }),
  ).toHaveAttribute("href", "/for-hvac-companies");
  await expect(
    page.getByRole("link", { name: "how I work with AI agents", exact: true }),
  ).toHaveAttribute("href", "/how-i-work-with-ai");
  await expect(copyEmailButton(page)).toBeVisible();
  expect(errors).toEqual([]);
});

test("the page makes no failed request and does not prefetch the documents", async ({
  page,
}) => {
  const failed: string[] = [];
  const documents: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.endsWith(".pdf")) documents.push(path);
  });
  page.on("response", (response) => {
    const path = new URL(response.url()).pathname;
    // Vercel serves the analytics script. A local server does not have it.
    if (response.status() >= 400 && !path.startsWith("/_vercel/")) {
      failed.push(`${response.status()} ${path}`);
    }
  });
  await page.goto("/", { waitUntil: "networkidle" });
  // On Vercel, a route prefetch of a PDF file returns 404.
  expect(documents).toEqual([]);
  expect(failed).toEqual([]);
});

test("project previews open and close with the keyboard", async ({ page }) => {
  await page.goto("/");
  const project = page.getByRole("article", { name: "Jonah White" });
  const preview = project.getByText("Preview website", { exact: true });
  const image = project.getByRole("img");
  await expect(image).toBeHidden();
  await preview.focus();
  await page.keyboard.press("Enter");
  await expect(image).toBeVisible();
  await expect(image).toHaveJSProperty("complete", true);
  expect(
    await image.evaluate(
      (element: HTMLImageElement) =>
        element.naturalWidth > 0 && element.naturalHeight > 0,
    ),
  ).toBe(true);
  await page.keyboard.press("Enter");
  await expect(image).toBeHidden();
});

test("the page and native previews work without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  const page = await context.newPage();
  try {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Richard Álvarez", exact: true }),
    ).toBeVisible();
    const projects = page.getByRole("region", { name: "Selected websites" });
    await expect(projects.getByRole("link")).toHaveCount(4);
    const project = page.getByRole("article", { name: "Joaquín Morales" });
    await project.getByText("Preview website", { exact: true }).click();
    await expect(project.getByRole("img")).toBeVisible();
    await expect(
      page.locator('a[href="/Richard_Alvarez_Resume.pdf"]'),
    ).toBeVisible();
    await expect(
      page.locator('a[href="/Richard_Alvarez_CV.pdf"]'),
    ).toBeVisible();
    await expect(
      page.locator('a[href="mailto:rawalvarez731@gmail.com"]'),
    ).toBeVisible();
    await expect(page.getByRole("button")).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test("copies the email address and confirms the result", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await copyEmailButton(page).click();
  await expect(
    page.getByRole("status").filter({ hasText: "Copied." }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "rawalvarez731@gmail.com",
  );
});

test("clipboard refusal preserves a usable email fallback", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async () => {
          throw new DOMException("Permission denied", "NotAllowedError");
        },
      },
    });
  });
  await page.goto("/");
  await copyEmailButton(page).click();
  await expect(
    page.getByRole("status").filter({ hasText: /Copy is unavailable/ }),
  ).toBeVisible();
  await expect(
    page.locator('a[href="mailto:rawalvarez731@gmail.com"]'),
  ).toBeFocused();
  await expect(copyEmailButton(page)).toHaveCount(0);
});

test("reduced motion keeps the background static", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Richard Álvarez", exact: true }),
  ).toBeVisible();
  await expect(page.locator("canvas")).toBeHidden();
});

for (const width of [320, 390, 768, 1440]) {
  test(`remains readable and accessible at ${width}px`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(
      page.getByRole("region", { name: "Selected websites" }),
    ).toBeVisible();
    const size = await page.evaluate(() => ({
      content: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    }));
    expect(size.content).toBe(size.viewport);
    const accessibility = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(accessibility.violations).toEqual([]);
    await page.screenshot({
      path: testInfo.outputPath(`portfolio-${width}.png`),
      fullPage: true,
    });
  });
}

for (const [width, height] of [
  [320, 454],
  [375, 548],
  [390, 664],
  [568, 320],
  [667, 331],
  [844, 340],
  [1024, 600],
  [1366, 650],
  [1440, 780],
  [1920, 950],
]) {
  test(`fits on one screen at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(copyEmailButton(page)).toBeVisible();
    // Each row in the Links section starts at the left edge. The two PDF links share one row.
    const rows = await page
      .locator(".contact .contact-link")
      .evaluateAll((links) =>
        links.map((link) => {
          const box = link.getBoundingClientRect();
          return { left: Math.round(box.left), top: Math.round(box.top) };
        }),
      );
    await expect(
      page.locator(".contact").getByRole("link", { name: "(773) 469-9726", exact: true }),
    ).toHaveAttribute("href", "tel:+17734699726");
    expect(rows).toHaveLength(5);
    const rowStarts = new Map<number, number>();
    for (const row of rows) {
      rowStarts.set(row.top, Math.min(rowStarts.get(row.top) ?? row.left, row.left));
    }
    expect(rowStarts.size).toBe(4);
    expect(new Set(rowStarts.values()).size).toBe(1);
    await expect(page.locator("footer")).toBeInViewport({ ratio: 1 });
    const size = await page.evaluate(() => ({
      contentHeight: document.documentElement.scrollHeight,
      viewportHeight: window.innerHeight,
      contentWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    }));
    expect(size.contentHeight).toBe(size.viewportHeight);
    expect(size.contentWidth).toBe(size.viewportWidth);
  });
}

test("serves the existing documents and correct portfolio metadata", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page).toHaveTitle(
    /Richard Álvarez.*Web Developer.*AI Engineer/i,
  );
  expect(
    await page
      .locator('link[rel="canonical"]')
      .evaluate((element: HTMLLinkElement) => element.href),
  ).toBe("https://richardalvarez.info/");
  for (const path of [
    "/Richard_Alvarez_Resume.pdf",
    "/Richard_Alvarez_CV.pdf",
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  }
  const icon = await request.get("/favicon-32x32.png");
  expect(icon.status()).toBe(200);
  expect(icon.headers()["content-type"]).toBe("image/png");
});

test("serves the page about work with AI agents", async ({ page, request }) => {
  const response = await request.get("/how-i-work-with-ai");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("text/html");

  await page.goto("/how-i-work-with-ai");
  await expect(page).toHaveTitle("How I work with AI agents");
  await expect(
    page.getByRole("heading", { level: 1, name: "How I work with AI agents" }),
  ).toBeVisible();
  expect(
    await page
      .locator('link[rel="canonical"]')
      .evaluate((element: HTMLLinkElement) => element.href),
  ).toBe("https://richardalvarez.info/how-i-work-with-ai");

  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain(
    "https://richardalvarez.info/how-i-work-with-ai",
  );
});

test("serves the offer for HVAC companies with the words of the demo", async ({
  page,
  request,
}) => {
  const response = await request.get("/for-hvac-companies");
  expect(response.status()).toBe(200);

  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/for-hvac-companies");
  await expect(page).toHaveTitle(
    "Websites for HVAC companies | Richard Álvarez",
  );
  await expect(
    page.getByRole("heading", { level: 1, name: "Websites for HVAC companies" }),
  ).toBeVisible();
  expect(
    await page
      .locator('link[rel="canonical"]')
      .evaluate((element: HTMLLinkElement) => element.href),
  ).toBe("https://richardalvarez.info/for-hvac-companies");

  // The four items of the demo page https://airlogicchi.com/for-hvac-companies.
  const build = page.getByRole("region", {
    name: "What I build for your company",
  });
  for (const item of [
    "A front end made for your brand.",
    "Connected to the software you already use.",
    "An AI chat that knows your company.",
    "The parts you need and no more.",
  ]) {
    await expect(build.getByText(item, { exact: true })).toBeVisible();
  }

  await expect(
    page.getByRole("link", { name: "Open the demo", exact: true }),
  ).toHaveAttribute("href", "https://airlogicchi.com/");
  await expect(
    page.getByRole("link", { name: "Read what the demo shows", exact: true }),
  ).toHaveAttribute("href", "https://airlogicchi.com/for-hvac-companies");
  // The address and the subject are those of the demo.
  await expect(
    page
      .getByRole("region", { name: "Talk to me" })
      .getByRole("link", { name: "me@richardalvarez.info", exact: true }),
  ).toHaveAttribute(
    "href",
    "mailto:me@richardalvarez.info?subject=A%20website%20for%20my%20HVAC%20company",
  );
  await expect(
    page
      .getByRole("region", { name: "Talk to me" })
      .getByRole("link", { name: "(773) 469-9726", exact: true }),
  ).toHaveAttribute("href", "tel:+17734699726");
  await expect(
    page.getByRole("navigation", { name: "Portfolio" }).getByRole("link"),
  ).toHaveAttribute("href", "/");

  // Richard did not decide a price. The page shows no price and no placeholder.
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/[$€]|\bUSD\b|TODO|TBD|\[|\]/);
  expect(errors).toEqual([]);

  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain(
    "https://richardalvarez.info/for-hvac-companies",
  );
});

// The home page changes its text size and its columns with the screen height. The offer page does not.
for (const [width, height] of [
  [320, 568],
  [844, 340],
  [1440, 900],
]) {
  test(`the offer page is one readable column at ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/for-hvac-companies");
    await page.evaluate(() => document.fonts.ready);
    const layout = await page.evaluate(() => {
      const main = document.querySelector("main")!.getBoundingClientRect();
      const footer = document.querySelector("footer")!.getBoundingClientRect();
      const heading = document.querySelector("h1")!.getBoundingClientRect();
      const lead = document.querySelector(".offer-lead")!.getBoundingClientRect();
      return {
        contentWidth: document.documentElement.scrollWidth,
        viewportWidth: window.innerWidth,
        textSize: getComputedStyle(document.documentElement).fontSize,
        footerBelowMain: footer.top >= main.bottom,
        footerCentered:
          Math.abs(footer.left + footer.right - window.innerWidth) <= 1,
        leadFillsColumn: Math.abs(lead.width - main.width) <= 1,
        leadBelowHeading: lead.top >= heading.bottom,
      };
    });
    expect(layout).toEqual({
      contentWidth: layout.viewportWidth,
      viewportWidth: width,
      textSize: "16px",
      footerBelowMain: true,
      footerCentered: true,
      leadFillsColumn: true,
      leadBelowHeading: true,
    });
    const accessibility = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(accessibility.violations).toEqual([]);
  });
}

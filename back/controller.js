import fs from "fs";

const file = "./urls.json";

export function getUrls() {
  if (!fs.existsSync(file)) return {};
  const data = fs.readFileSync(file, "utf-8");
  return JSON.parse(data);
}

export function writeUrls(urls) {
  fs.writeFileSync(file, JSON.stringify(urls, null, 2));
}

function generateCode() {
  return Math.random().toString(36).substring(2, 7);
}

export function createShortUrl(req, res) {
  let { tam_url } = req.body;

  if (!tam_url) {
    return res.status(400).json({ error: "tam_url is required" });
  }

  tam_url = tam_url.trim();

  const urls = getUrls();

  let qisaUrl;
  do {
    qisaUrl = generateCode();
  } while (urls[qisaUrl]);

  urls[qisaUrl] = tam_url;
  writeUrls(urls);

  res.json({ short_url: `${req.protocol}://${req.get("host")}/${qisaUrl}` });
}

export function redirectUrl(req, res) {
  const { code } = req.params;
  const urls = getUrls();

  const longUrl = urls[code];

  if (longUrl) {
    res.redirect(longUrl);
  } else {
    res.status(404).json({ error: "URL not found" });
  }
}

export function getAllUrls(req, res) {
  const urls = getUrls();
  res.json(urls);
}

export default function formatTitle(text = "") {
  const formatedText = text.replaceAll("&quot;", '"');

  return formatedText.length > 50
    ? `${formatedText.slice(51)}...`
    : formatedText;
}

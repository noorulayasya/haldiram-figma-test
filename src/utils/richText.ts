export function renderNode(node: any, parentType?: string): string {
  if (node.type === "root") {
    return node.children.map((child: any) => renderNode(child)).join("");
  }

  if (node.type === "heading") {
    const level = node.level || 2;

    return `<h${level} class="terms-h${level}">
      ${node.children.map((child: any) => renderNode(child, "heading")).join("")}
    </h${level}>`;
  }

  if (node.type === "paragraph") {
    return `<p class="terms-p">
      ${node.children.map((child: any) => renderNode(child, "paragraph")).join("")}
    </p>`;
  }

  if (node.type === "list") {
    const tag = node.listType === "ordered" ? "ol" : "ul";
    const className = node.listType === "ordered" ? "terms-ol" : "terms-ul";

    return `<${tag} class="${className}">
      ${node.children.map((child: any) => renderNode(child)).join("")}
    </${tag}>`;
  }

  if (node.type === "list-item") {
    return `<li class="terms-li">
    <p class="terms-p">
      ${node.children.map((child: any) => renderNode(child)).join("")}
    </p>
  </li>`;
  }

  if (node.type === "text") {
    let text = node.value.replace(/\n/g, "<br>");

    if (node.bold) text = `<strong>${text}</strong>`;
    if (node.italic) text = `<em>${text}</em>`;

    return text;
  }

  if (node.type === "link") {
    const inner = node.children.map((child: any) => renderNode(child)).join("");
    return `<a class="terms-link" href="${node.url}" target="${node.target}">${inner}</a>`;
  }

  return "";
}

export function renderRichText(data: any) {
  return renderNode(data);
}

interface RTETextNode {
  type: "text";
  value: string;
  bold?: boolean;
}

interface RTENode {
  type: string;
  children?: Array<RTENode | RTETextNode>;
}

interface RTERoot {
  type: "root";
  children: RTENode[];
}

export interface AnnouncementPart {
  text: string;
  highlight?: boolean;
}

export function formatRTEMessage(rteValue?: string): AnnouncementPart[] {
  if (!rteValue) return [];

  try {
    const parsed = JSON.parse(rteValue) as RTERoot;

    const extractParts = (node: RTENode | RTETextNode): AnnouncementPart[] => {
      if (node.type === "text" && "value" in node) {
        const textNode = node as RTETextNode;

        return [
          {
            text: textNode.value,
            highlight: textNode.bold || false,
          },
        ];
      }

      if ("children" in node && node.children) {
        return node.children.flatMap(extractParts);
      }

      return [];
    };

    return parsed.children.flatMap(extractParts);
  } catch (error) {
    console.error("Invalid RTE JSON", error);
    return [];
  }
}

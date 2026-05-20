import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";
import "./App.css";
import { BlockInspector } from "./BlockInspector";

function App() {
  // 데이터 모델의 모든 요소(props / styled content / children)가
  // 우측 인스펙터에 드러나도록 초기 콘텐츠를 구성합니다.
  const editor = useCreateBlockNote({
    initialContent: [
      {
        type: "heading",
        props: { level: 1 },
        content: "블록 데이터 모델 들여다보기",
      },
      {
        type: "paragraph",
        content:
          "왼쪽에서 입력/서식을 바꾸면 오른쪽 editor.document JSON이 실시간으로 바뀝니다.",
      },
      {
        // content를 배열로 주면 인라인 단위로 styles를 확인할 수 있습니다.
        type: "paragraph",
        content: [
          { type: "text", text: "이 문장에는 ", styles: {} },
          { type: "text", text: "굵은", styles: { bold: true } },
          { type: "text", text: " · ", styles: {} },
          { type: "text", text: "기울임", styles: { italic: true } },
          { type: "text", text: " · ", styles: {} },
          { type: "text", text: "색상", styles: { textColor: "blue" } },
          { type: "text", text: " 스타일이 섞여 있습니다.", styles: {} },
        ],
      },
      {
        // children: 부모 블록 안에 중첩된 블록 배열. Tab 들여쓰기로도 생성됨.
        type: "bulletListItem",
        content: "부모 리스트 항목 (children 보유)",
        children: [
          {
            type: "bulletListItem",
            content: "자식 항목 — 부모의 children 배열 안에 있습니다",
          },
        ],
      },
      {
        type: "checkListItem",
        props: { checked: false },
        content: "이 박스를 클릭하면 props.checked 가 false → true 로 바뀝니다",
      },
    ],
  });

  return (
    <div className="layout">
      <main className="editor-pane">
        <BlockNoteView editor={editor} />
      </main>
      <BlockInspector editor={editor} />
    </div>
  );
}

export default App;

import { useState } from "react";
import { useEditorChange } from "@blocknote/react";
import type { BlockNoteEditor } from "@blocknote/core";

/**
 * 학습용 인스펙터.
 *
 * BlockNote의 "문서"는 결국 블록 객체의 배열입니다. `editor.document`가
 * 현재 트리(Block[])를 반환하고, 블록 1개는 다음 모양입니다:
 *
 *   {
 *     id: string,          // 블록마다 자동 부여되는 고유 ID
 *     type: string,        // "paragraph" | "heading" | "checkListItem" | ...
 *     props: { ... },      // 타입별 속성 (heading.level, checkListItem.checked, 정렬/색상 등)
 *     content: [ ... ],    // 인라인 콘텐츠 배열 — { type:"text", text, styles:{bold,...} } / link
 *     children: [ ... ],   // 중첩 블록 배열 (Tab 들여쓰기 / 토글로 생성)
 *   }
 *
 * useEditorChange는 에디터가 바뀔 때마다 콜백을 실행합니다. 여기선 그때마다
 * 카운터 state를 올려 컴포넌트를 리렌더 → 최신 editor.document를 다시 출력합니다.
 */
export function BlockInspector({
  editor,
}: {
  editor: BlockNoteEditor;
}) {
  const [, setTick] = useState(0);

  // 모든 에디터 변경(타이핑, 서식, 블록 추가/이동 등)마다 호출됨.
  useEditorChange(() => setTick((t) => t + 1), editor);

  const json = JSON.stringify(editor.document, null, 2);

  return (
    <aside className="inspector">
      <h2 className="inspector__title">editor.document</h2>
      <ul className="inspector__legend">
        <li>
          <code>id</code> 블록 고유 ID (자동 생성)
        </li>
        <li>
          <code>type</code> 블록 종류 (paragraph / heading / …)
        </li>
        <li>
          <code>props</code> 타입별 속성 (level, checked, 정렬, 색상)
        </li>
        <li>
          <code>content</code> 인라인 콘텐츠 배열 (text + styles, link)
        </li>
        <li>
          <code>children</code> 중첩 블록 (Tab 들여쓰기로 생성)
        </li>
      </ul>
      <pre className="inspector__json">{json}</pre>
    </aside>
  );
}

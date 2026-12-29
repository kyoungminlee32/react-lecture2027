import { Routes, Route } from "react-router-dom";
import { Layout } from "./layouts/Layout";
import { AlertGuide } from "./prototype/sample/alert-guide";
import { UseHookId } from "./prototype/sample/use-hook-Id";
import { UseHookEffect } from "./prototype/sample/use-hook-Effect";
import { UseHookMemo } from "./prototype/sample/use-hook-Memo";
import { UseHookContext } from "./prototype/sample/use-hook-Context";
import { UseHookRef } from "./prototype/sample/use-hook-Ref";
import { UseHookCallback } from "./prototype/sample/use-hook-Callback";
import { UseHookReducer } from "./prototype/sample/use-hook-Reducer";
import "./App.css";

function App() {
  return (
    <Layout>
      <Routes>
        {/* {MENU_ITEMS.map((item) => (
          <Route key={item.to} path={item.to} element={item.element} />
        ))} */}
        {/* 실제 파일 주소 Link랑 경로 맞추면 문제 없음 */}
        <Route path="/alert-guide" element={<AlertGuide />} />
        <Route path="/prototype/sample/use-hook-Id" element={<UseHookId />} />
        <Route
          path="/prototype/sample/use-hook-Effect"
          element={<UseHookEffect />}
        />
        <Route
          path="/prototype/sample/use-hook-Memo"
          element={<UseHookMemo />}
        />
        <Route
          path="/prototype/sample/use-hook-Context"
          element={<UseHookContext />}
        />
        <Route path="/prototype/sample/use-hook-Ref" element={<UseHookRef />} />
        <Route
          path="/prototype/sample/use-hook-Callback"
          element={<UseHookCallback />}
        />
        <Route
          path="/prototype/sample/use-hook-Reducer"
          element={<UseHookReducer />}
        />
      </Routes>
    </Layout>
  );
}

export default App;

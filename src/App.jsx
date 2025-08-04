import React from "react";
import LoginForm from "./LoginForm";
import { getCurrentDateTime } from "./utils";

const articleStyles = {
  container: "article",
  title: "article-title",
  body: "article-body",
  link: "article-link",
};

function App() {
  return (
    <div className={articleStyles.container}>
      <h1 className={articleStyles.title}>Welcome to the Bootcamp</h1>
      <p className={articleStyles.body}>
        This is the body of the article. Here you will learn React JSX basics.
      </p>
      <a className={articleStyles.link} href="#">
        Read more
      </a>

      {/* แทรก LoginForm */}
      <LoginForm />

      {/* แสดงเวลาปัจจุบันด้วยฟังก์ชัน getCurrentDateTime */}
      <div className="boot-camp-start-time">
        เริ่มค่ายเมื่อเวลา: {getCurrentDateTime()}
      </div>
    </div>
  );
}

export default App;


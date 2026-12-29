import { Header } from "./Header";
import { Content } from "./Content";
import { Footer } from "./Footer";
import "./_layout.scss";

export const Page = () => {
  return (
    <div className="contextPage">
      <Header />
      <Content />
      <Footer />
    </div>
  );
};

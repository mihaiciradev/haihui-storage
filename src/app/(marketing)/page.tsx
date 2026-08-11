import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Haihui Storage · lasă bagajul, du-te haihui",
  description:
    "Cauți un magazin de încredere, îți lași lucrurile și te duci haihui prin oraș. În curând în România.",
};

export default function Home() {
  return <HomeClient />;
}

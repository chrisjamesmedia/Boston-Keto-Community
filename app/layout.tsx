import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={
 title:"Boston Keto Community | Shared chef & keto meal prep",
 description:"Apply to join a Greater Boston cost-sharing collective for chef-prepared ketogenic meals, weekly pickup in Somerville and optional community dinners.",
 robots:{index:true,follow:true},
 openGraph:{title:"Boston Keto Community",description:"Chef-prepared ketogenic meals, weekly pickup in Somerville, and community dinners. Apply to join the Greater Boston collective.",type:"website"},
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

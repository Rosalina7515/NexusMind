import './globals.css' // 确保你的前端项目里有基本的 Tailwind 样式文件

export const metadata = {
  title: 'NexusMind',
  description: 'Your 3D Second Brain',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black m-0 p-0 overflow-hidden">{children}</body>
    </html>
  )
}
'use client'

import SyntaxHighlighter from 'react-syntax-highlighter'
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs'

interface Props {
  code: string
  language?: string
  className?: string
}

export function SyntaxHighlighter({ code, language = 'typescript', className }: Props) {
  return (
    <SyntaxHighlighter
      language={language}
      style={atomOneDark}
      className={className}
      customStyle={{
        margin: 0,
        padding: '0',
        backgroundColor: 'transparent',
        fontSize: '12px',
      }}
      wrapLines={true}
      codeTagProps={{
        style: {
          fontFamily: 'ui-monospace, SFMono-Regular, Consolas, monospace',
        },
      }}
    >
      {code}
    </SyntaxHighlighter>
  )
}

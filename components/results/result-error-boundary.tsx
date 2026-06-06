'use client'

import React from 'react'

type Props = {
  children: React.ReactNode
}

type State = {
  hasError: boolean
}

export class ResultErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    console.error('Result module crashed:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl border border-border/50 bg-muted/40 p-6 text-sm text-muted-foreground">
          这个模块暂时没有生成完整内容，但页面其他部分可以继续查看。
        </div>
      )
    }

    return this.props.children
  }
}
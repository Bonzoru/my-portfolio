"use client"

import { compareDesc } from "date-fns"

import { CollapsibleList } from "@/components/collapsible-list"
import { SectionCallout } from "@/components/section-callout"
import { useTranslation } from "@/lib/i18n/use-translation"

import { SECURITY_RECOGNITIONS } from "../../data/recognitions"
import { Panel, PanelHeader, PanelTitle, PanelTitleSup } from "../panel"
import { RecognitionItem } from "./recognition-item"

const SORTED_RECOGNITIONS = [...SECURITY_RECOGNITIONS].sort((a, b) => {
  const byDate = compareDesc(new Date(a.date), new Date(b.date))
  if (byDate !== 0) return byDate
  return b.certificateNumber.localeCompare(a.certificateNumber)
})

export function SecurityRecognitions() {
  const { t } = useTranslation()

  return (
    <Panel id="security-recognitions">
      <SectionCallout side="left" className="top-10">
        {t.recognitions.callout}
      </SectionCallout>

      <PanelHeader>
        <PanelTitle>
          {t.recognitions.title}
          <PanelTitleSup>({SECURITY_RECOGNITIONS.length})</PanelTitleSup>
        </PanelTitle>
      </PanelHeader>

      <CollapsibleList
        items={SORTED_RECOGNITIONS}
        max={3}
        keyExtractor={(item) => item.id}
        renderItem={(item) => <RecognitionItem recognition={item} />}
      />
    </Panel>
  )
}

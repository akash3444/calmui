"use client";

import { useEffect, useRef, useState } from "react";
import {
  type ImperativePanelHandle,
  PanelResizeHandle,
} from "react-resizable-panels";
import { ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { blockScreens } from "@/description/blocks";
import { cn } from "@/lib/utils";
import { useBlockContext } from "@/providers/block-provider";
import { Spinner } from "../ui/spinner";

const BlockPreview = () => {
  const [isIframeHeightDefined, setIsIframeHeightDefined] = useState(false);
  const resizablePanelRef = useRef<ImperativePanelHandle>(null);
  const {
    screenSize: selectedScreenSize,
    iframeRef,
    iframeSrc,
    handleIframeLoad: applyTheme,
  } = useBlockContext();
  const blockScreen = blockScreens.find(
    ({ name }) => name === selectedScreenSize
  );

  useEffect(() => {
    if (resizablePanelRef.current) {
      resizablePanelRef.current.resize(blockScreen?.size || 100);
    }
  }, [selectedScreenSize]);

  const contentResizeObserverRef = useRef<ResizeObserver | null>(null);

  useEffect(() => () => contentResizeObserverRef.current?.disconnect(), []);

  const syncIframeHeightToContent = () => {
    const iframe = iframeRef.current;
    const iframeBody = iframe?.contentWindow?.document.body;
    if (!(iframe && iframeBody)) {
      return;
    }
    iframe.style.height = `${iframeBody.scrollHeight}px`;
  };

  const handleIframeLoad = () => {
    syncIframeHeightToContent();
    contentResizeObserverRef.current?.disconnect();
    const iframeBody = iframeRef.current?.contentWindow?.document.body;
    if (iframeBody) {
      contentResizeObserverRef.current = new ResizeObserver(
        syncIframeHeightToContent
      );
      contentResizeObserverRef.current.observe(iframeBody);
    }
    setIsIframeHeightDefined(true);
    applyTheme();
  };

  // A server-rendered iframe can finish loading before React attaches onLoad
  // biome-ignore lint/correctness/useExhaustiveDependencies: run once after hydration
  useEffect(() => {
    const iframeDocument = iframeRef.current?.contentDocument;
    const loadedBeforeHydration =
      iframeDocument?.readyState === "complete" &&
      iframeDocument.location.href !== "about:blank";
    if (loadedBeforeHydration) {
      handleIframeLoad();
    }
  }, []);

  return (
    <div className="shadow-xs/2 md:-me-6">
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel defaultSize={120} minSize={30} ref={resizablePanelRef}>
          <div
            className={cn(
              "relative flex h-full w-full items-center justify-center overflow-auto rounded-xl border",
              !isIframeHeightDefined && "h-[700px]"
            )}
          >
            {/** biome-ignore lint/a11y/noNoninteractiveElementInteractions: iframe is interactive */}
            <iframe
              className={cn({ invisible: !isIframeHeightDefined })}
              height="100%"
              onLoad={handleIframeLoad}
              ref={iframeRef}
              src={iframeSrc}
              title="Block Preview"
              width="100%"
            />
            {!isIframeHeightDefined && (
              <Spinner className="absolute inset-0 m-auto size-8" />
            )}
          </div>
        </ResizablePanel>
        <PanelResizeHandle className="group/resize-handle relative flex w-6 shrink-0 cursor-ew-resize items-center rounded-full max-md:hidden focus-visible:outline-hidden">
          <span className="ms-3 h-9.5 w-1.25 rounded-full bg-border transition-colors duration-150 ease-out group-hover/resize-handle:bg-muted-foreground/50 group-focus-visible/resize-handle:bg-muted-foreground/50 group-data-[resize-handle-state=drag]/resize-handle:bg-muted-foreground/70 motion-reduce:transition-none" />
        </PanelResizeHandle>
        <ResizablePanel defaultSize={0} />
      </ResizablePanelGroup>
    </div>
  );
};

export default BlockPreview;

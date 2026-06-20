"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { sizeGuideData } from "@/lib/data";

export function SizeGuide() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" className="h-auto p-0 font-mono text-[10px] uppercase">
          Size guide
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Size Guide</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full font-mono text-xs tabular-nums">
              <thead>
                <tr className="border-b border-steel/20 text-left text-steel">
                  {sizeGuideData.headers.map((header) => (
                    <th key={header} className="pb-2 pr-4 font-normal uppercase">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizeGuideData.rows.map((row) => (
                  <tr
                    key={row[0]}
                    className="border-b border-steel/10 text-graphite"
                  >
                    {row.map((cell, i) => (
                      <td key={i} className="py-2 pr-4">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 border-t border-steel/20 pt-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-steel">
              Fit comparison
            </p>
            {sizeGuideData.fitNotes.map((note) => (
              <div key={note.model} className="grid grid-cols-[1fr_2fr] gap-2 text-xs">
                <span className="font-mono uppercase text-graphite">{note.model}</span>
                <span className="text-steel">{note.fit}</span>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

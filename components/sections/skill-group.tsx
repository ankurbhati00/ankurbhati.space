import { Badge } from "@/components/ui/badge";
import type { SkillGroup as SkillGroupData } from "@/data/types";

interface SkillGroupProps {
  group: SkillGroupData;
}

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <div className="bg-background p-6">
      <h3 className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
        {group.label}
      </h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li key={skill}>
            <Badge>{skill}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

import type { IconType } from 'react-icons';
import { FaCss3Alt, FaDocker, FaGitAlt, FaHtml5, FaJava, FaJs, FaLinux, FaNodeJs, FaVuejs } from 'react-icons/fa';
import { SiAnsible, SiApachekafka, SiGitlab, SiKubernetes, SiPostgresql, SiQuarkus, SiSpringboot, SiSwagger, SiTypescript } from 'react-icons/si';
import { LuDatabase, LuNetwork, LuWorkflow } from 'react-icons/lu';
import { skillPercentages } from '../data/portfolio';

const skillIcons: Record<string, IconType> = {
  Java: FaJava,
  'Spring Boot': SiSpringboot,
  Quarkus: SiQuarkus,
  'REST APIs': LuNetwork,
  'Node.js': FaNodeJs,
  'Vue.js': FaVuejs,
  TypeScript: SiTypescript,
  JavaScript: FaJs,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  Docker: FaDocker,
  'Docker Compose': FaDocker,
  Kubernetes: SiKubernetes,
  'GitLab CI/CD': SiGitlab,
  Ansible: SiAnsible,
  Linux: FaLinux,
  Git: FaGitAlt,
  GitLab: SiGitlab,
  PostgreSQL: SiPostgresql,
  MySQL: LuDatabase,
  Oracle: LuDatabase,
  'SQL Server': LuDatabase,
  SQL: LuDatabase,
  'Clean Architecture': LuWorkflow,
  Microservices: LuWorkflow,
  'Distributed Systems': SiApachekafka,
  Swagger: SiSwagger,
};

export function SkillCategory({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-[#DCE5F0] bg-white p-6">
      <h4 className="mb-4 text-lg font-semibold text-[#132238]">{title}</h4>
      <div className="space-y-4">
        {items.map((name) => {
          const percent = skillPercentages[name] ?? 60;
          const SkillIcon = skillIcons[name];
          return (
            <div key={name}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-md border border-[#DCE5F0] bg-[#F5F8FC] flex items-center justify-center text-sm text-[#2563EB]">
                    {SkillIcon ? <SkillIcon size={15} /> : <span className="text-[#132238]">{name[0]}</span>}
                  </div>
                  <div className="text-sm font-medium text-[#132238]">{name}</div>
                </div>
                <div className="text-sm text-[#506176]">{percent}%</div>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-[#F5F8FC]">
                <div className="h-2 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] transition-all" style={{ width: `${percent}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SkillCategory;

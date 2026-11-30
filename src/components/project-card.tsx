import { SiGithub } from "@icons-pack/react-simple-icons";
import { Calendar, ExternalLink, Tag as TagIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Project } from "@/data/projects";

function formatDate(d: Date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(d);
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="h-full overflow-hidden">
      {project.image && (
        <div className="w-full overflow-hidden px-6">
          <Image
            src={project.image}
            width={project.image.width}
            alt={project.imageAlt ?? `${project.title} project image`}
            className="aspect-video w-full rounded-xl border bg-secondary/30 object-contain"
          />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <CardHeader>
          <CardTitle>
            <Button
              variant="link"
              size="lg"
              className="h-auto whitespace-normal px-0! text-left text-lg"
              asChild
            >
              <Link
                href={project.link.live ?? project.link.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.title}
                <ExternalLink
                  aria-hidden="true"
                  className="size-4 shrink-0 opacity-80"
                />
              </Link>
            </Button>
          </CardTitle>
          <CardDescription className="text-md text-muted-foreground">
            {project.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Calendar size={14} /> {formatDate(project.date)}
            </span>

            {project.tags?.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <h4 className="inline-flex items-center gap-1 text-muted-foreground">
              <TagIcon size={14} /> Technologies
            </h4>

            {project.technologies.map((tech) => (
              <Badge variant="outline" key={tech}>
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="mt-auto flex flex-wrap items-center gap-3">
          <Button variant="outline" size="icon-lg" asChild>
            <Link
              aria-label={`GitHub repository for ${project.title}`}
              href={project.link.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiGithub size={24} />
            </Link>
          </Button>

          {project.link.live && (
            <Button variant="link" asChild>
              <Link
                href={project.link.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium"
              >
                Live Demo
                <ExternalLink
                  aria-hidden="true"
                  className="size-4 shrink-0 opacity-80"
                />
              </Link>
            </Button>
          )}
        </CardFooter>
      </div>
    </Card>
  );
}

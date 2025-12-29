interface AppHeaderProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function AppHeader({ title, description, action }: AppHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/60">
      <div>
        <h2 className="text-3xl font-display font-bold text-foreground">{title}</h2>
        <p className="text-muted-foreground mt-1">{description}</p>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

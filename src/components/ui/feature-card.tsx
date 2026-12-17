import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader } from "./card";

const FeatureCard = ({ icon, title, description }: { icon: string | LucideIcon; title: string; description: string }) => {
    const Icon = typeof icon === "string" ? null : icon;
    return (
        <Card className="h-full flex flex-col justify-between gap-4 rounded-lg">
            <CardHeader>
                {Icon ? (
                    <div className="w-10 h-10 rounded-[10px] bg-primary/10 text-primary flex items-center justify-center" aria-hidden="true">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                ) : (
                    <div className="w-10 h-10">
                        <img src={icon as string} alt="" width="40" height="40" loading="lazy" />
                    </div>
                )}
            </CardHeader>
            <CardContent>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">
                    {title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                    {description}
                </p>
            </CardContent>
        </Card>
    );
};

export default FeatureCard;

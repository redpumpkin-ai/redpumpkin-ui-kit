import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Tag,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Alert,
  AlertTitle,
  AlertDescription,
  Separator,
} from '@/lib/main'
import { RiCircleFill, RiTerminalLine } from '@remixicon/react'

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-heading-24">{title}</h2>
      <Separator />
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </section>
  )
}

function App() {
  return (
    <div className="bg-background-default text-foreground min-h-screen p-8 font-sans">
      <div className="mx-auto max-w-4xl space-y-12">
        <header className="space-y-2">
          <h1 className="text-heading-40">
            RedPumpkin UI Kit
          </h1>
          <p className="text-muted-foreground text-body-18">
            A comprehensive component library for building modern web
            applications.
          </p>
        </header>

        <Section title="Buttons">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button size="icon">
            <span className="sr-only">Icon</span>
            <RiCircleFill className="size-4" aria-hidden="true" />
          </Button>
        </Section>

        <Section title="Badges">
          <Tag>Default</Tag>
          <Tag variant="outline">Outline</Tag>
          <Tag variant="rounded">Rounded</Tag>
        </Section>

        <Section title="Inputs">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input type="email" id="email" placeholder="Email" />
          </div>
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="password">Password</Label>
            <Input type="password" id="password" placeholder="Password" />
          </div>
        </Section>

        <Section title="Cards">
          <Card className="w-[350px]">
            <CardHeader>
              <CardTitle>Create project</CardTitle>
              <CardDescription>
                Deploy your new project in one-click.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-body-14">
                Your new project will be deployed to Vercel.
              </p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">Cancel</Button>
              <Button>Deploy</Button>
            </CardFooter>
          </Card>
        </Section>

        <Section title="Avatars">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </Section>

        <Section title="Alerts">
          <Alert>
            <RiTerminalLine className="h-4 w-4" />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>
              You can add components to your app using the cli.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <RiTerminalLine className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Your session has expired. Please log in again.
            </AlertDescription>
          </Alert>
        </Section>
      </div>
    </div>
  )
}

export default App

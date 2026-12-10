import { useId, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { useArgs } from 'storybook/preview-api'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetBody,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet'
import { Button } from './button'
import { Input } from './input'
import { Label } from './label'

type Props = React.ComponentProps<typeof Sheet> &
  Pick<
    React.ComponentProps<typeof SheetContent>,
    'side' | 'size' | 'showCloseButton'
  > & { showFooter: boolean }

function TicketSheet({
  side,
  size,
  showFooter,
  showCloseButton,
  ...props
}: Props) {
  const id = useId()
  const [contact, setContact] = useState({
    name: 'Cad',
    email: 'cad@redpumpkin.ai',
  })
  return (
    <Sheet {...props}>
      <SheetTrigger asChild>
        <Button>Buka detail tiket</Button>
      </SheetTrigger>
      <SheetContent side={side} size={size} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>Detail tiket</SheetTitle>
          <SheetDescription>
            SYNC-142 · Webhook GitHub gagal mengirim status ke tiket.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <form
            id={id}
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              setContact({
                name: String(data.get('name')),
                email: String(data.get('email')),
              })
              props.onOpenChange?.(false)
            }}
          >
            <div className="grid gap-1.5">
              <Label htmlFor={id + '-name'}>Nama</Label>
              <Input
                id={id + '-name'}
                name="name"
                defaultValue={contact.name}
                className="text-body-14 md:text-body-14 group-data-[size=sm]/sheet:text-body-12 md:group-data-[size=sm]/sheet:text-body-12 group-data-[size=lg]/sheet:text-body-16 md:group-data-[size=lg]/sheet:text-body-16 rounded-xl shadow-none group-data-[size=lg]/sheet:h-10 group-data-[size=sm]/sheet:h-8"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor={id + '-email'}>Email</Label>
              <Input
                id={id + '-email'}
                name="email"
                type="email"
                defaultValue={contact.email}
                className="text-body-14 md:text-body-14 group-data-[size=sm]/sheet:text-body-12 md:group-data-[size=sm]/sheet:text-body-12 group-data-[size=lg]/sheet:text-body-16 md:group-data-[size=lg]/sheet:text-body-16 rounded-xl shadow-none group-data-[size=lg]/sheet:h-10 group-data-[size=sm]/sheet:h-8"
              />
            </div>
          </form>
        </SheetBody>
        {showFooter && (
          <SheetFooter>
            <SheetClose asChild>
              <Button
                variant="outline"
                size={size}
                className="text-button-14 rounded-lg"
              >
                Batal
              </Button>
            </SheetClose>
            <Button
              type="submit"
              form={id}
              size={size}
              className="text-button-14 rounded-lg"
            >
              Simpan perubahan
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}

const meta = {
  title: 'UI/Sheet',
  component: Sheet,
  subcomponents: {
    SheetBody,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
  },
  tags: ['autodocs'],
  args: {
    open: true,
    side: 'right',
    size: 'default',
    showFooter: true,
    showCloseButton: true,
  },
  argTypes: {
    side: {
      control: 'inline-radio',
      options: ['right', 'left', 'top', 'bottom'],
    },
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <TicketSheet
        {...args}
        onOpenChange={(open) => {
          args.onOpenChange?.(open)
          updateArgs({ open })
        }}
      />
    )
  },
} satisfies Meta<Props>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Controlled: Story = { args: { open: false } }
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Left: Story = { args: { side: 'left' } }
export const Top: Story = { args: { side: 'top' } }
export const Bottom: Story = { args: { side: 'bottom' } }

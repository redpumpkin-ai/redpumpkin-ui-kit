# Design-system-V.0.1 component map

[Design source](https://www.figma.com/design/mer2BopNIlIe5At9JahDuX/Design-system-V.0.1) · 14 December 2026

Run `npm run storybook` to open the examples below. Each row lists the main public exports for one Figma component page. Multiple variants share a component. Field examples compose labels, controls and descriptions. Card lists use grouped items. Toast notifications use Sonner. The icon pages supply Remix icons. Cover, Foundation and Sample App are outside this component inventory.

| Figma page | UI kit exports | Local Storybook |
| --- | --- | --- |
| Button | `Button` | [Button](http://127.0.0.1:6006/?path=/story/ui-button--default) |
| Button Group | `ButtonGroup` | [ButtonGroup](http://127.0.0.1:6006/?path=/story/ui-buttongroup--default) |
| Toggle | `Toggle`, `ToggleGroup` | [Toggle](http://127.0.0.1:6006/?path=/story/ui-toggle--default), [ToggleGroup](http://127.0.0.1:6006/?path=/story/ui-togglegroup--default) |
| Badges | `Badge` | [Badge](http://127.0.0.1:6006/?path=/story/ui-badge--default) |
| Inputs | `Input`, `Textarea`, `Field`, `FieldLabel`, `FieldDescription` | [Input](http://127.0.0.1:6006/?path=/story/ui-input--default), [Textarea](http://127.0.0.1:6006/?path=/story/ui-textarea--default), [Field](http://127.0.0.1:6006/?path=/story/ui-field--default) |
| Input OTP | `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator` | [InputOTP](http://127.0.0.1:6006/?path=/story/ui-inputotp--default) |
| Input Group | `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupText`, `InputGroupInput`, `InputGroupTextarea` | [InputGroup](http://127.0.0.1:6006/?path=/story/ui-inputgroup--default) |
| Code Editor | `CodeEditor` | [CodeEditor](http://127.0.0.1:6006/?path=/story/ui-codeeditor--default) |
| Select | `Select`, `SelectTrigger`, `SelectContent`, `Field` | [Select](http://127.0.0.1:6006/?path=/story/ui-select--default) |
| Native Select | `NativeSelect`, `NativeSelectField` | [Native Select](http://127.0.0.1:6006/?path=/story/ui-nativeselect--default) |
| Dropdown Menu | `DropdownMenu`, `DropdownMenuAccountItems` ([Figma](https://www.figma.com/design/3vNaBP80Bf2LiGCHMhiPmS/virtual-assistant-v.2.0?node-id=711-177965)) | [My Account](http://127.0.0.1:6006/?path=/story/ui-sidebar--workspace-menu), [DropdownMenu](http://127.0.0.1:6006/?path=/story/ui-dropdownmenu--default) |
| Context Menu | `ContextMenu` | [ContextMenu](http://127.0.0.1:6006/?path=/story/ui-contextmenu--default) |
| Menubar | `Menubar`, `MenubarTrigger`, `MenubarContent` | [Menubar](http://127.0.0.1:6006/?path=/story/ui-menubar--default) |
| Command | `Command`, `Combobox`, `ComboboxField` | [Command](http://127.0.0.1:6006/?path=/story/ui-command--default), [Combobox](http://127.0.0.1:6006/?path=/story/ui-combobox--default), [Multiple](http://127.0.0.1:6006/?path=/story/ui-combobox--multiple), [Field](http://127.0.0.1:6006/?path=/story/ui-combobox--field) |
| Calendar | `Calendar`, `CalendarDayButton`, `DatePicker` | [Calendar](http://127.0.0.1:6006/?path=/story/ui-calendar--default), [DatePicker](http://127.0.0.1:6006/?path=/story/ui-datepicker--default) |
| Empty | `Empty` | [Empty](http://127.0.0.1:6006/?path=/story/ui-empty--default) |
| Kbd | `Kbd`, `KbdGroup` | [Kbd](http://127.0.0.1:6006/?path=/story/ui-kbd--default) |
| Dialog / Alert Dialog | `Dialog`, `AlertDialog`, `DialogContent`, `AlertDialogContent`, `DialogSummary` | [Dialog](http://127.0.0.1:6006/?path=/story/ui-dialog--default), [AlertDialog](http://127.0.0.1:6006/?path=/story/ui-alertdialog--default) |
| Sheet | `Sheet` | [Sheet](http://127.0.0.1:6006/?path=/story/ui-sheet--default) |
| Drawer | `Drawer` | [Drawer](http://127.0.0.1:6006/?path=/story/ui-drawer--default) |
| Popover | `Popover` | [Popover](http://127.0.0.1:6006/?path=/story/ui-popover--default) |
| Hover Card | `HoverCard` | [HoverCard](http://127.0.0.1:6006/?path=/story/ui-hovercard--default) |
| Toast | `Toaster`, `toast` | [Sonner](http://127.0.0.1:6006/?path=/story/ui-sonner--default) |
| Checkbox | `Checkbox`, `CheckboxField` | [Checkbox](http://127.0.0.1:6006/?path=/story/ui-checkbox--default) |
| Radio Group | `RadioGroup`, `RadioGroupItem`, `RadioGroupItemField` | [RadioGroup](http://127.0.0.1:6006/?path=/story/ui-radiogroup--default) |
| Switch | `Switch`, `SwitchField` | [Switch](http://127.0.0.1:6006/?path=/story/ui-switch--default) |
| Tabs | `Tabs` | [Tabs](http://127.0.0.1:6006/?path=/story/ui-tabs--default) |
| Accordion | `Accordion` | [Accordion](http://127.0.0.1:6006/?path=/story/ui-accordion--default) |
| Collapsible | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent` | [Collapsible](http://127.0.0.1:6006/?path=/story/ui-collapsible--default) |
| Alert | `Alert` | [Alert](http://127.0.0.1:6006/?path=/story/ui-alert--default) |
| Tooltip | `Tooltip` | [Tooltip](http://127.0.0.1:6006/?path=/story/ui-tooltip--default) |
| Avatar | `Avatar`, `AvatarStatus`, `AvatarFallback`, `AvatarImage` | [Avatar](http://127.0.0.1:6006/?path=/story/ui-avatar--default) |
| Skeleton | `Skeleton`, `SkeletonText`, `SkeletonAvatar`, `SkeletonRow`, `SkeletonCard` | [Skeleton](http://127.0.0.1:6006/?path=/story/ui-skeleton--default) |
| Spinner | `Spinner` | [Spinner](http://127.0.0.1:6006/?path=/story/ui-spinner--default) |
| Separator | `Separator` | [Separator](http://127.0.0.1:6006/?path=/story/ui-separator--horizontal) |
| Scroll Area & Resizable | `ScrollArea`, `ScrollBar`, `ResizableHandle` | [ScrollArea](http://127.0.0.1:6006/?path=/story/ui-scrollarea--default), [Resizable](http://127.0.0.1:6006/?path=/story/ui-resizable--default) |
| Progress | `Progress`, `ProgressField` | [Progress](http://127.0.0.1:6006/?path=/story/ui-progress--default) |
| Slider | `Slider` | [Slider](http://127.0.0.1:6006/?path=/story/ui-slider--default) |
| Breadcrumb | `Breadcrumb`, `BreadcrumbList` | [Breadcrumb](http://127.0.0.1:6006/?path=/story/ui-breadcrumb--default) |
| Navigation Menu | `NavigationMenu`, `NavigationMenuLinkItem` | [NavigationMenu](http://127.0.0.1:6006/?path=/story/ui-navigationmenu--default) |
| [Inbox loading](https://www.figma.com/design/3vNaBP80Bf2LiGCHMhiPmS/virtual-assistant-v.2.0?node-id=711-179017) | `WorkspaceLayout` | [Default](http://127.0.0.1:6006/?path=/story/ui-workspacelayout--default) |
| Sidebar | `DesignSystem.SidebarProvider`, `DesignSystem.WorkspaceSidebar`, `DesignSystem.SidebarInset` | [Expanded](http://127.0.0.1:6006/?path=/story/ui-sidebar--default), [Collapsed](http://127.0.0.1:6006/?path=/story/ui-sidebar--collapsed) |
| Card | `Card`, `FeatureCard`, `ActionCard`, `ItemGroup` | [Card](http://127.0.0.1:6006/?path=/story/ui-card--default) |
| Aspect Ratio | `AspectRatio`, `AspectRatioFigure` | [Aspect Ratio](http://127.0.0.1:6006/?path=/story/ui-aspectratio--default) |
| Carousel | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselDots` | [Carousel](http://127.0.0.1:6006/?path=/story/ui-carousel--default) |
| Item | `Item`, `ItemGroup` | [Item](http://127.0.0.1:6006/?path=/story/ui-item--default) |
| Table | `Table`, `TableGroupHeader`, `TableGlyph`, `Pagination` | [Table](http://127.0.0.1:6006/?path=/story/ui-table--default), [Pagination](http://127.0.0.1:6006/?path=/story/ui-pagination--default) |
| Chart | `ChartCard`, `ChartLegendItem`, `BarListItem`, `ChartTooltip` | [Chart](http://127.0.0.1:6006/?path=/story/ui-chart--basic) |
| Timeline | `Timeline`, `TimelineItem` | [Timeline](http://127.0.0.1:6006/?path=/story/ui-timeline--default) |
| Agent | `Attachment`, `Suggestion`, `MessageActions`, `PromptInput`, `MessageUser`, `MessageAssistant`, `Thinking`, `Step`, `ToolCall`, `Approval`, `Plan`, `PlanStep`, `Citation`, `Source`, `Sources`, `Artifact` | [Conversation](http://127.0.0.1:6006/?path=/story/ui-agent--conversation) |

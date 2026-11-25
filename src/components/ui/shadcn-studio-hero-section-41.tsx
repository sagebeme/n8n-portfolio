// shadcn studio "hero section 41", adapted for this site:
// - its own header and menus are left out (the site already has a navigation bar),
//   so the base-ui menu, navigation-menu and collapsible parts aren't needed;
// - buttons are router links, so /projects and /contact work without a full page load;
// - pictures are wide n8n screenshots, so the image boxes keep that shape;
// - the avatar next to a comment is optional;
// - the content width matches the rest of the site (1180px, same side padding).
import { useCallback, useEffect, useState, createContext, useContext } from "react"
import type { ComponentProps, KeyboardEvent } from "react"
import { Link } from "react-router-dom"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"
import Autoplay from "embla-carousel-autoplay"
import useEmblaCarousel from "embla-carousel-react"
import type { UseEmblaCarouselType } from "embla-carousel-react"
import { ArrowRightIcon } from "lucide-react"

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type MenuData = {
  id: number | string
  img: string
  imgAlt: string
  userAvatar?: string
  userComment: string
}

export type HeroSection41Props = {
  /** Slides shown in the carousels, each with a comment. */
  menudata?: MenuData[]
  heading?: string
  description?: string
  primaryCtaLabel?: string
  secondaryCtaLabel?: string
  primaryCtaHref?: string
  secondaryCtaHref?: string
  /** Delay between automatic slides in milliseconds. */
  autoplayDelay?: number
  className?: string
}

/* -------------------------------------------------------------------------- */
/*                         UI primitives (self-contained)                     */
/* -------------------------------------------------------------------------- */

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
      },
      size: {
        default: "h-8 gap-1.5 px-2.5",
        lg: "h-9 gap-1.5 px-2.5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

const Button = ({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) => {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

const Separator = ({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) => {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselProps = {
  opts?: UseCarouselParameters[0]
  plugins?: UseCarouselParameters[1]
  setApi?: (api: CarouselApi) => void
}

const CarouselContext = createContext<{
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
} | null>(null)

const useCarousel = () => {
  const context = useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

const Carousel = ({
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: ComponentProps<"div"> & CarouselProps) => {
  const [carouselRef, api] = useEmblaCarousel({ ...opts, axis: "x" }, plugins)

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        api?.scrollPrev()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        api?.scrollNext()
      }
    },
    [api]
  )

  useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  return (
    <CarouselContext.Provider value={{ carouselRef }}>
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

const CarouselContent = ({ className, ...props }: ComponentProps<"div">) => {
  const { carouselRef } = useCarousel()

  return (
    <div
      ref={carouselRef}
      className="overflow-hidden"
      data-slot="carousel-content"
    >
      <div className={cn("-ml-4 flex", className)} {...props} />
    </div>
  )
}

const CarouselItem = ({ className, ...props }: ComponentProps<"div">) => {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn("min-w-0 shrink-0 grow-0 basis-full pl-4", className)}
      {...props}
    />
  )
}

/* -------------------------------------------------------------------------- */
/*                                Hero section                                */
/* -------------------------------------------------------------------------- */

const HeroSection41 = ({
  menudata = [],
  heading = "Savor the taste of perfection",
  description = "Welcome to Restaurant where passion meets the plate. From sizzling appetisers to signature desserts, every dish is crafted to delight your senses.",
  primaryCtaLabel = "Order now",
  secondaryCtaLabel = "Book table",
  primaryCtaHref = "/",
  secondaryCtaHref = "/",
  autoplayDelay = 3000,
  className,
}: HeroSection41Props) => {
  const [mainApi, setMainApi] = useState<CarouselApi>()
  const [thumbApi, setThumbApi] = useState<CarouselApi>()
  const [commentsApi, setCommentsApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [autoplay] = useState(() =>
    Autoplay({ delay: autoplayDelay, stopOnInteraction: false })
  )

  // Keep the three carousels in sync, whichever one the user interacts with.
  useEffect(() => {
    const apis = [mainApi, thumbApi, commentsApi]
    const cleanups: Array<() => void> = []

    apis.forEach((api) => {
      if (!api) return

      const onSelect = () => {
        const selectedIndex = api.selectedScrollSnap()

        setCurrent(selectedIndex)
        apis.forEach((other) => {
          if (other && other !== api) other.scrollTo(selectedIndex)
        })
      }

      api.on("select", onSelect)
      cleanups.push(() => api.off("select", onSelect))
    })

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [mainApi, thumbApi, commentsApi])

  const handleThumbClick = useCallback(
    (index: number) => {
      mainApi?.scrollTo(index)
    },
    [mainApi]
  )

  return (
    <div className={cn("overflow-x-hidden", className)}>
      <section className="flex-1 py-12 sm:py-16 lg:py-24">
        <div className="mx-auto flex h-full max-w-[1180px] flex-col gap-16 px-5 sm:px-8">
          {/* Hero Header */}
          <div className="grid grid-cols-1 gap-6 gap-y-12 md:gap-y-16 lg:grid-cols-5">
            <div className="flex w-full flex-col justify-center gap-5 max-lg:items-center lg:col-span-3 lg:h-95.5">
              <h1 className="text-3xl leading-[1.29167] font-semibold text-balance max-lg:text-center sm:text-4xl lg:text-5xl">
                {heading}
              </h1>

              <p className="max-w-xl text-xl text-muted-foreground max-lg:text-center">
                {description}
              </p>

              <div className="flex flex-wrap items-center gap-4 max-lg:justify-center">
                <Button
                  size="lg"
                  className="group relative w-fit overflow-hidden rounded-full text-base before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,color-mix(in_oklab,var(--color-primary-foreground)_50%,transparent)_50%,transparent_75%,transparent_100%)] before:bg-size-[250%_250%,100%_100%] before:bg-position-[200%_0,0_0] before:bg-no-repeat before:transition-[background-position_0s_ease] before:duration-1000 hover:before:bg-position-[-100%_0,0_0]"
                  render={<Link to={primaryCtaHref} />}
                  nativeButton={false}
                >
                  {primaryCtaLabel}
                  <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>
                <Button
                  size="lg"
                  className="rounded-full bg-primary/10 text-base text-primary hover:bg-primary/20 [a]:hover:bg-primary/20"
                  render={<Link to={secondaryCtaHref} />}
                  nativeButton={false}
                >
                  {secondaryCtaLabel}
                </Button>
              </div>
            </div>

            <Carousel
              className="w-full lg:col-span-2"
              setApi={setMainApi}
              plugins={[autoplay]}
              opts={{ loop: true }}
            >
              <CarouselContent>
                {menudata.map((item) => (
                  <CarouselItem
                    key={item.id}
                    className="flex w-full items-center justify-center"
                  >
                    <img
                      src={item.img}
                      alt={item.imgAlt}
                      className="w-full rounded-xl border border-border object-contain"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div className="grid grid-cols-1 gap-24 gap-y-12 md:gap-y-16 lg:grid-cols-5">
            <Carousel
              className="relative w-full max-lg:order-2 lg:col-span-3"
              setApi={setThumbApi}
              opts={{ loop: true }}
            >
              <div className="pointer-events-none absolute inset-y-0 left-0 z-1 w-25 bg-linear-to-r from-background via-85% to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-1 w-25 bg-linear-to-l from-background via-85% to-transparent" />
              <CarouselContent className="my-1 flex">
                {menudata.map((item, index) => (
                  <CarouselItem
                    key={item.id}
                    className="basis-1/2 cursor-pointer items-center sm:basis-1/3 md:basis-1/4 lg:basis-1/3 xl:basis-1/4"
                    onClick={() => handleThumbClick(index)}
                  >
                    <div className="relative flex h-33 items-center justify-center">
                      <div
                        className={cn(
                          "absolute bottom-0 -z-1",
                          current === index ? "text-primary" : "text-border"
                        )}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="161"
                          height="92"
                          viewBox="0 0 161 92"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M0.682517 80.6118L0.501193 39.6946C0.480127 34.9409 3.80852 30.8294 8.46241 29.8603L148.426 0.713985C154.636 -0.579105 160.465 4.16121 160.465 10.504V80.7397C160.465 86.2674 155.98 90.7465 150.453 90.7397L10.6701 90.5674C5.16936 90.5607 0.706893 86.1125 0.682517 80.6118Z"
                            stroke="currentColor"
                          />
                        </svg>
                      </div>
                      <img
                        src={item.img}
                        alt={item.imgAlt}
                        className="w-32 rounded-md"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            <Carousel
              className="flex w-full items-center justify-center lg:col-span-2"
              setApi={setCommentsApi}
              opts={{ loop: true }}
            >
              <CarouselContent>
                {menudata.map((item) => (
                  <CarouselItem
                    key={item.id}
                    className="flex h-full min-h-14 w-full items-center justify-center gap-4 px-6"
                  >
                    {item.userAvatar && (
                      <img
                        src={item.userAvatar}
                        alt=""
                        className="size-10 rounded-full border-4 border-background drop-shadow-lg"
                      />
                    )}
                    <Separator
                      orientation="vertical"
                      className="hidden h-6! w-0.5! rounded-full! bg-primary sm:block data-vertical:self-center"
                    />
                    <p className="text-card-foreground">{item.userComment}</p>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HeroSection41

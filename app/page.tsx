import Hero from "@/components/home/Hero";
import VillaScene from "@/components/home/VillaScene";
import RetreatsScroller from "@/components/home/RetreatsScroller";
import UpcomingList from "@/components/home/UpcomingList";
import Mission from "@/components/home/Mission";
import Clinic from "@/components/home/Clinic";
import RoomsGrid from "@/components/home/RoomsGrid";
import QuoteScene from "@/components/home/QuoteScene";
import VisualTour from "@/components/home/VisualTour";
import CtaBand from "@/components/layout/CtaBand";
import { img } from "@/content/img";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero image={img("yogagaiarc", "Morning yoga in the open-air shala at Villa Gaia")} />

      <VillaScene
        chapters={[
          {
            image: img("villa-gaia-interior-1", "Marble and teak interior of Villa Gaia opening onto the pool"),
            title: "Marble, teak & open air",
            line: "Eight bedrooms around a semi-open living space and dining terrace.",
          },
          {
            image: img("villa-gaia-bali-pool-2", "Chlorine-free pool at Villa Gaia"),
            title: "Water, heat & stillness",
            line: "Chlorine-free pool, far-infrared sauna, hot tub and massage room.",
          },
          {
            image: img("img-0016", "View over the rice terraces of Ubud"),
            title: "Fifteen minutes to Ubud",
            line: "A short walk to town, 90 minutes from Ngurah Rai Airport.",
          },
        ]}
      />

      <RetreatsScroller
        cards={[
          {
            title: "Detox & Yoga",
            line: "A deep or light cleanse with daily yoga, colonics and massage.",
            meta: "3 – 10 days · from USD 780",
            href: "/retreats/detox",
            image: img("4b8ca3148ca541bdadc687648eeff50a", "Fresh cold-pressed juices"),
          },
          {
            title: "Transcendental Meditation",
            line: "Learn TM in six days with Balinese teacher I Wayan Sutrisna.",
            meta: "6 days · from USD 1,695",
            href: "/retreats/transcendental-meditation",
            image: img("wayan-tm", "TM teacher I Wayan Sutrisna"),
          },
          {
            title: "Private Villa Rental",
            line: "The whole villa for your retreat, training or celebration.",
            meta: "16 – 18 guests · 8 bedrooms",
            href: "/venue-rental",
            image: img("ashtanga-yoga-retreat-by-the-pool-gaia-retreat-center-ubud-bali", "Group yoga by the pool"),
          },
          {
            title: "Wellness Retreats",
            line: "Ashtanga, teacher trainings and raw food chef courses with global facilitators.",
            meta: "Hosted programmes",
            href: "/upcoming-retreats",
            image: img("savasana-by-the-pool-bali", "Savasana beside the pool"),
          },
        ]}
      />

      <UpcomingList
        title="Arrive any day"
        rows={[
          {
            when: "Any day",
            title: "Detox & Yoga Retreat",
            who: "Signature programme · 3, 5, 7 or 10 days",
            href: "/retreats/detox",
            image: img("coconut-water-in-bali-villa-gaia-retreat", "Fresh coconut"),
          },
          {
            when: "Year-round",
            title: "Transcendental Meditation",
            who: "With I Wayan Sutrisna · 6 days",
            href: "/retreats/transcendental-meditation",
            image: img("more-mindful-woman-window-1080x675", "Meditating by the window"),
          },
          {
            when: "5 days · any time",
            title: "Wellness & Detox Spa Package",
            who: "Juices, float, sauna, colonic & lymphatic massage",
            href: "/holistic-therapies",
            image: img("screenshot-2026-01-09-at-7-55-19-a-m", "Detox juices and turmeric"),
          },
          {
            when: "Your dates",
            title: "Host your own retreat",
            who: "Whole-villa rental for 16 – 18 guests",
            href: "/venue-rental",
            image: img("opening-circle-gaia-retreat-center", "Opening circle at Villa Gaia"),
          },
        ]}
      />

      <Mission />
      <Clinic />
      <RoomsGrid />

      <QuoteScene
        image={img("sunset-in-bali-villa-gaia-retreat", "Sunset over the palms at Villa Gaia")}
        quote="Just living is not enough… one must have sunshine, freedom and a little flower."
        by="Hans Christian Andersen"
      />

      <VisualTour
        top={[
          img("200hr-aligned-flow-elements-yoga-teacher-training-ubud-bali-pool", "Bougainvillea beside the pool at Villa Gaia"),
          img("flower-mandala-ubud-bali-yoga-retreat-center", "Flower mandala at Gaia Retreat Center"),
          img("bali-gaia6", "Carved wooden entrance gate at Villa Gaia"),
          img("villa-gaia-retreat-center-breakfast-1", "Breakfast at Villa Gaia"),
          img("ashtangis-by-the-pool-at-villa-gaia", "Ashtanga yoga by the pool at Villa Gaia"),
          img("sunrise-in-bali-villa-giaa", "Sunrise over Villa Gaia"),
          img("hang-drum-bali", "Hang drum at Villa Gaia"),
          img("pool-view-200hr-bali-ytt-yoga-teacher-training-1", "Pool view during a yoga teacher training at Villa Gaia"),
        ]}
        bottom={[
          img("dsc03563", "Ganesha statue and marigold offerings at Villa Gaia"),
          img("betsy-hanson-nourish-you-singing-retreat-villa-gaia-bali-10", "Singing retreat circle around a flower mandala"),
          img("breakfast-fruits-in-bali-at-villa-gaia", "Tropical fruit breakfast at Villa Gaia"),
          img("pool-200hr-bali-yoga-teacher-training-tulum-richelle", "Villa Gaia and its pool"),
          img("sound-bowl", "Tibetan singing bowl"),
          img("dsc03915", "Balinese blessing ceremony in the garden"),
          img("lunch-in-bamboo-bali", "Lunch served in bamboo at Villa Gaia"),
          img("pranavayu-yoga-by-david-magone", "Yoga class in the shala at Villa Gaia"),
        ]}
      />

      <CtaBand />
    </>
  );
}

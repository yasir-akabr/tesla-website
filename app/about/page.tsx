
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
    Target,
    Eye,
    GraduationCap,
    BookOpen,
    Lightbulb,
    ShieldCheck,
    ArrowUpRight,
} from "lucide-react";

export default function AboutPage() {
    return (
        <main className="min-h-screen overflow-x-clip bg-[#F5F5F7]">
            <Navbar />

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-white pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-20">

                <div className="pointer-events-none absolute -right-32 -top-20 h-96 w-96 rounded-full bg-[#F2CF00]/5 blur-3xl" />
                <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#134883]/5 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12">

                    {/* LEFT CONTENT */}
                    <div className="max-w-2xl">

                        <span className="inline-flex items-center gap-2 rounded-full border border-[#F2CF00]/30 bg-[#FFF9D9] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#134883]">
                            <span className="h-2 w-2 rounded-full bg-[#F2CF00]" />
                            About Tesla Academy
                        </span>

                        <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#134883] sm:text-5xl lg:text-[58px]">
                            Building Futures.
                            <br />
                            <span className="text-[#F2CF00]">
                                Creating Excellence.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                            Tesla Medical & IIT Classes is dedicated to preparing
                            aspiring medical and engineering professionals for
                            competitive examinations through quality education,
                            expert guidance and a strong academic foundation.
                        </p>

                        <a
                            href="#vision-mission"
                            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#134883] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#134883]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#F2CF00] hover:text-[#134883]"
                        >
                            Discover Our Purpose
                            <ArrowUpRight size={17} />
                        </a>

                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="relative mx-auto w-full max-w-[550px] lg:ml-auto">

                        {/* Image background decoration */}
                        <div className="relative mx-auto w-full max-w-[550px]">
                            {/* Background frame */}

                            {/* Main image */}
                            <div className="relative h-[380px] overflow-hidden rounded-[28px] shadow-xl sm:h-[440px]">
                                <img
                                    src="/images/about-academy.jfif"
                                    alt="Students learning at Tesla Medical and IIT Academy"
                                    className="h-full w-full object-cover object-center"
                                />

                                {/* Bottom gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#134883]/70 via-transparent to-transparent" />

                                {/* Image caption */}
                                <div className="absolute bottom-6 left-6 z-10 text-white">
                                    <h3 className="text-xl font-bold">
                                        Learn. Grow. Achieve.
                                    </h3>
                                    <p className="mt-1 text-sm text-white/90">
                                        Building a brighter academic future.
                                    </p>
                                </div>
                            </div>

                            {/* Preparation badge */}
                            <div className="absolute -bottom-5 left-5 z-20 flex items-center gap-3 rounded-xl bg-white p-3 shadow-lg">
                                <div className="rounded-lg bg-[#FFF9D9] p-3 text-[#134883]">
                                    <span className="text-xl">📖</span>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-[#134883]">
                                        NEET & IIT Preparation
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        Focused academic learning
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Floating badge */}
                        <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-xl sm:-left-6 sm:p-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF9D9] text-[#134883]">
                                <BookOpen size={21} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[#134883]">
                                    NEET & IIT Preparation
                                </p>
                                <p className="mt-1 text-[10px] text-gray-500">
                                    Focused academic learning
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ACADEMY INTRODUCTION */}
            <section className="py-14 sm:py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">

                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2B659D]">
                            Who We Are
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#134883] sm:text-4xl">
                            TESLA Medical NEET IIT Academy
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
                            Tesla Medical & IIT Classes is committed to providing
                            high-quality educational services for students aspiring
                            to enter prestigious medical and engineering institutions.
                            Our academic programmes focus on preparing students for
                            the National Eligibility cum Entrance Test (NEET) and
                            IIT-JEE examinations.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                            Through structured academic training, a supportive learning
                            environment and continuously evolving teaching methods,
                            we aim to develop students' knowledge, confidence and
                            problem-solving abilities.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="rounded-3xl bg-[#134883] p-7 text-white shadow-xl sm:p-10">
                            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#F2CF00]">
                                <GraduationCap size={30} />
                            </div>

                            <h3 className="text-2xl font-bold sm:text-3xl">
                                Education That Shapes Your Tomorrow.
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-white/70">
                                We believe every student deserves the right guidance,
                                strong concepts and an opportunity to achieve their
                                academic ambitions.
                            </p>

                            <div className="mt-8 h-1 w-20 rounded-full bg-[#F2CF00]" />
                        </div>

                        <div className="absolute -bottom-4 -right-3 -z-10 h-full w-full rounded-3xl border border-[#F2CF00]/30" />
                    </div>

                </div>
            </section>

            {/* VISION AND MISSION */}
            <section
                id="vision-mission"
                className="bg-white py-14 sm:py-20"
            >
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

                    <div className="mx-auto mb-10 max-w-2xl text-center">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2B659D]">
                            Our Purpose
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold text-[#134883] sm:text-4xl">
                            Vision & Mission
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            The principles that guide our commitment to educational
                            excellence and student success.
                        </p>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-2">

                        {/* Mission */}
                        <div className="group rounded-2xl border border-gray-200 bg-[#FAFAFC] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F2CF00]/60 hover:shadow-xl sm:p-9">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF9D9] text-[#134883] transition-colors group-hover:bg-[#F2CF00] group-hover:text-[#134883]">
                                <Target size={27} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-[#134883]">
                                Our Mission
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-gray-600">
                                Tesla Medical & IIT Classes is dedicated to delivering
                                cutting-edge educational services for aspiring medical
                                and engineering professionals preparing for NEET and
                                IIT-JEE examinations.
                            </p>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                We are committed to fostering a supportive learning
                                environment, maintaining legal and ethical standards,
                                and ensuring the comprehensive development of students
                                through rigorous academic training.
                            </p>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                We uphold transparency, fairness and integrity while
                                continually improving our teaching approaches to meet
                                the evolving demands of competitive examinations.
                            </p>

                        </div>

                        {/* Vision */}
                        <div className="group rounded-2xl border border-gray-200 bg-[#FAFAFC] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F2CF00]/60 hover:shadow-xl sm:p-9">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#134883]/5 text-[#134883] transition-colors group-hover:bg-[#134883] group-hover:text-white">
                                <Eye size={27} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-[#134883]">
                                Our Vision
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-gray-600">
                                Tesla Medical NEET IIT Academy envisions pioneering
                                excellence in medical and engineering education by
                                fostering a dynamic learning environment.
                            </p>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                We aspire to nurture bright minds through a strong
                                curriculum, modern learning facilities and a culture
                                that encourages innovation, integrity and inclusivity.
                            </p>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                Through our commitment to quality education, we aim
                                to shape future leaders in medicine and engineering
                                who can make a positive contribution to society.
                            </p>

                        </div>

                    </div>
                </div>
            </section>

            {/* CORE VALUES */}
            <section className="py-14 sm:py-20">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

                    <div className="mb-10 text-center">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2B659D]">
                            What Drives Us
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold text-[#134883] sm:text-4xl">
                            Our Core Values
                        </h2>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {[
                            {
                                icon: BookOpen,
                                title: "Quality Education",
                                description:
                                    "Building strong concepts through structured learning and academic excellence.",
                            },
                            {
                                icon: ShieldCheck,
                                title: "Integrity",
                                description:
                                    "Maintaining transparency, fairness and ethical educational practices.",
                            },
                            {
                                icon: Lightbulb,
                                title: "Innovation",
                                description:
                                    "Continuously improving our teaching methods and learning experiences.",
                            },
                            {
                                icon: GraduationCap,
                                title: "Student Growth",
                                description:
                                    "Supporting students in developing confidence, knowledge and skills.",
                            },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F2CF00]/60 hover:shadow-lg"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF9D9] text-[#134883]">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-5 text-base font-bold text-[#134883]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-xs leading-6 text-gray-500">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}

                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

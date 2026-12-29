import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    judul: z.string(),
    jenis: z.enum(['website', 'pentest', 'internal']),
    paket: z.string().nullable(),
    sektor: z.string(),
    status: z.enum(['demo', 'internal']),
    ringkasan: z.string(),
    masalah: z.string(),
    solusi: z.string(),
    fitur: z.array(z.string()),
    teknologi: z.array(z.string()),
    durasi: z.string(),
    hasilTarget: z.string(),
    gambar: z.string(),
    tanggal: z.string(),
    urut: z.number(),
    catatanLab: z.string().optional(),
    /** Website demo yang bisa dibuka, beserta gambar laporannya. */
    demoUrl: z.string().optional(),
  }),
});

const articlesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    judul: z.string(),
    ringkasan: z.string(),
    tanggal: z.string(),
    kategori: z.enum(['Website', 'Keamanan', 'Bisnis']),
    bacaMenit: z.number(),
  }),
});

export const collections = {
  projects: projectsCollection,
  articles: articlesCollection,
};

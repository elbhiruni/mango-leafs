export type Disease = {
	name: string;
	category: 'disease' | 'healthy' | 'pest';
	description: string;
	cause?: string;
	symptom?: string[];
	favorableConditions?: string[];
	transmission?: string[];
	prevention?: string[];
	solutions?: string[];
	references: {
		title: string;
		authors?: string;
		year: number;
		journal?: string;
		doi?: string;
		url?: string;
	}[];
	imagePath: string;
	show: boolean;
};

const DISEASE: Disease[] = [
	{
		name: 'Anthracnose',
		category: 'disease',
		description:
			'Antraknosa merupakan penyakit tanaman mangga yang disebabkan oleh jamur dari kelompok Colletotrichum. Penyakit ini dapat menyerang daun, ranting, bunga, dan buah.',
		cause:
			'Disebabkan oleh jamur dari kompleks spesies <i>Colletotrichum gloeosporioides</i> dan kelompok <i>Colletotrichum</i> lainnya.',
		symptom: [
			'Muncul bercak berwarna cokelat hingga cokelat tua dengan bentuk tidak beraturan pada permukaan daun.',
			'Bercak dapat berbentuk bulat, lonjong, atau menyebar mengikuti jaringan daun.',
			'Daun muda lebih rentan mengalami infeksi dan kerusakan jaringan.',
			'Bercak dapat meluas dan menyatu sehingga menyebabkan jaringan daun mengalami nekrosis.',
			'Pada serangan berat, daun dapat mengering dan gugur sebelum waktunya.',
			'Gejala juga dapat ditemukan pada ranting, malai bunga, dan buah.'
		],
		favorableConditions: [
			'Kelembapan udara tinggi.',
			'Curah hujan tinggi.',
			'Permukaan daun sering berada dalam kondisi basah.',
			'Tajuk tanaman terlalu rapat sehingga sirkulasi udara kurang baik.'
		],
		transmission: [
			'Percikan air hujan yang membawa spora jamur.',
			'Penyebaran spora melalui angin dan air.',
			'Bahan tanaman yang telah terinfeksi.',
			'Infeksi laten pada jaringan tanaman yang sebelumnya tampak sehat.'
		],
		prevention: [
			'Gunakan bibit dan bahan tanam yang sehat.',
			'Lakukan pemangkasan tajuk untuk memperbaiki sirkulasi udara.',
			'Bersihkan daun dan ranting yang terinfeksi.',
			'Hindari penyiraman langsung pada tajuk tanaman.',
			'Lakukan pemantauan tanaman secara berkala, terutama saat musim hujan.'
		],
		solutions: [
			'Pangkas bagian tanaman yang terinfeksi.',
			'Kumpulkan dan musnahkan sisa tanaman yang terinfeksi.',
			'Gunakan fungisida yang terdaftar dan direkomendasikan untuk pengendalian antraknosa pada mangga.',
			'Pertimbangkan penggunaan agens pengendali hayati seperti Bacillus dan Trichoderma.',
			'Lakukan perlakuan air panas pada buah setelah panen hanya jika diperlukan untuk pengendalian infeksi pada buah.'
		],
		references: [
			{
				title:
					'Mango anthracnose disease: the current situation and direction for future research',
				authors: 'Dofuor et al.',
				year: 2023,
				journal: 'Frontiers in Microbiology',
				doi: '10.3389/fmicb.2023.1168203',
				url: 'https://doi.org/10.3389/fmicb.2023.1168203'
			}
		],
		imagePath: '/images/anthracnose/anthracnose-#.jpg',
		show: true
	},
	{
		name: 'Bacterial Canker',
		category: 'disease',
		description:
			'Bacterial canker atau bercak hitam bakteri merupakan penyakit pada tanaman mangga yang menyerang daun, ranting, dan buah. Infeksi menyebabkan munculnya bercak gelap serta kerusakan jaringan tanaman.',
		cause:
			'Disebabkan oleh bakteri <i>Xanthomonas citri</i> pv. <i>mangiferaeindicae</i>.',
		symptom: [
			'Muncul bercak kecil berwarna gelap hingga hitam pada permukaan daun.',
			'Bercak umumnya berbentuk bersudut karena dibatasi oleh tulang daun.',
			'Lesi tampak basah pada tahap awal, kemudian berkembang menjadi bercak berwarna cokelat tua atau hitam.',
			'Bercak dapat sedikit menonjol dan terkadang dikelilingi area berwarna kuning.',
			'Bercak yang semakin parah dapat menyatu dan menyebabkan jaringan daun mengering.',
			'Infeksi berat dapat menyebabkan daun menguning, mengering, dan gugur.'
		],
		favorableConditions: [
			'Kondisi lingkungan dengan curah hujan tinggi.',
			'Kelembapan tinggi dan permukaan tanaman yang sering basah.',
			'Angin kencang yang disertai hujan.',
			'Adanya luka atau kerusakan mekanis pada jaringan tanaman.'
		],
		transmission: [
			'Percikan air hujan yang membawa bakteri.',
			'Angin yang membawa percikan air dari tanaman terinfeksi.',
			'Penggunaan alat pemangkasan yang terkontaminasi.',
			'Pemindahan bibit atau bahan tanam yang terinfeksi.'
		],
		prevention: [
			'Gunakan bibit yang sehat dan bebas dari infeksi bakteri.',
			'Hindari penyiraman langsung pada bagian atas tanaman.',
			'Bersihkan dan sterilkan alat pemangkasan sebelum digunakan pada tanaman lain.',
			'Lakukan pemangkasan untuk mengurangi kelembapan tajuk.',
			'Pantau tanaman secara rutin, terutama setelah periode hujan.'
		],
		solutions: [
			'Pangkas bagian tanaman yang terinfeksi dan musnahkan sisa pangkasan.',
			'Lakukan pemangkasan saat kondisi cuaca kering.',
			'Gunakan bakterisida berbahan tembaga yang terdaftar untuk tanaman mangga sesuai petunjuk penggunaan.',
			'Hindari memindahkan bahan tanaman dari area yang terinfeksi.',
			'Terapkan pengendalian terpadu untuk mengurangi penyebaran bakteri.'
		],
		references: [
			{
				title:
					'A critical review on bacterial black spot of mango caused by Xanthomonas citri pv. mangiferaeindicae: Current status and direction for future research',
				year: 2024,
				journal: 'Forest Pathology',
				doi: '10.1111/efp.12860',
				url: 'https://doi.org/10.1111/efp.12860'
			}
		],
		imagePath: '/images/bacterial-canker/bacterial-canker-#.jpg',
		show: true
	},
	{
		name: 'Cutting Weevil',
		category: 'pest',
		description:
			'Kumbang pemotong daun mangga merupakan hama serangga yang menyerang daun muda. Aktivitas kumbang betina menyebabkan daun terpotong dan akhirnya gugur.',
		cause:
			'Disebabkan oleh serangan kumbang pemotong daun mangga <i>Deporaus marginatus</i> (Coleoptera: Curculionidae).',
		symptom: [
			'Muncul bekas gigitan atau sayatan pada bagian tepi dan sekitar tulang daun muda.',
			'Kumbang betina membuat sayatan pada daun untuk meletakkan telur.',
			'Daun terpotong dari bagian tepi hingga melewati tulang daun utama.',
			'Daun yang telah dipotong akan menggantung, layu, kemudian terlepas dan jatuh.',
			'Tunas muda dapat kehilangan sebagian besar daunnya sehingga tampak seperti dipotong menggunakan gunting.',
			'Serangan berat dapat menghambat pertumbuhan tanaman muda.'
		],
		favorableConditions: [
			'Ketersediaan daun muda sebagai sumber makanan dan tempat peletakan telur.',
			'Periode pertumbuhan tunas baru pada tanaman mangga.',
			'Keberadaan tanaman mangga yang menjadi inang bagi perkembangan kumbang.'
		],
		transmission: [
			'Penyebaran kumbang dewasa melalui perpindahan antarbagian tanaman.',
			'Perpindahan kumbang dewasa antar tanaman mangga.',
			'Pemindahan tanaman atau bahan tanam yang membawa serangga.'
		],
		prevention: [
			'Pantau pertumbuhan tunas dan daun muda secara rutin.',
			'Periksa keberadaan kumbang dewasa dan bekas pemotongan daun.',
			'Jaga kebersihan area perkebunan.',
			'Kumpulkan daun yang terpotong dan gugur untuk mengurangi perkembangan hama.',
			'Lakukan pemantauan lebih intensif pada tanaman muda.'
		],
		solutions: [
			'Kumpulkan dan musnahkan daun yang terpotong dan gugur.',
			'Lakukan pengendalian secara mekanis dengan mengambil kumbang dewasa apabila ditemukan.',
			'Gunakan perangkap yang sesuai untuk membantu pemantauan populasi kumbang.',
			'Gunakan insektisida yang terdaftar dan sesuai untuk hama ini apabila diperlukan.',
			'Utamakan pengendalian pada periode pertumbuhan daun baru.'
		],
		references: [
			{
				title:
					'Life-table study of mango leaf cutting weevil, Deporaus marginatus Pascoe (Coleoptera: Curculionidae) feeding on four mango cultivars',
				authors: 'Rashid, El Taj, and Jung',
				year: 2017,
				journal: 'Journal of Asia-Pacific Entomology',
				doi: '10.1016/j.aspen.2017.02.004',
				url: 'https://doi.org/10.1016/j.aspen.2017.02.004'
			}
		],
		imagePath: '/images/cutting-weevil/cutting-weevil-#.jpg',
		show: false
	},
	{
		name: 'Die Back',
		category: 'disease',
		description:
			'Mati pucuk merupakan penyakit yang menyebabkan ranting dan cabang tanaman mangga mengering secara bertahap, dimulai dari bagian ujung. Penyakit ini dapat berkembang hingga menyebabkan kematian cabang.',
		cause:
			'Dapat disebabkan oleh jamur <i>Lasiodiplodia theobromae</i> serta patogen lain yang berasosiasi dengan penyakit mati pucuk pada mangga.',
		symptom: [
			'Ranting berubah warna menjadi cokelat atau kehitaman dan mulai mengering dari bagian ujung.',
			'Daun pada ranting yang terinfeksi berubah warna menjadi cokelat, menggulung, dan mengering.',
			'Daun yang mengering dapat tetap menempel pada ranting sebelum akhirnya gugur.',
			'Kerusakan secara bertahap menjalar dari ujung ranting menuju cabang yang lebih besar.',
			'Pada bagian batang atau cabang yang terinfeksi dapat muncul luka dan keluarnya getah.',
			'Pada serangan berat, cabang mengalami kematian dan tanaman kehilangan sebagian besar daunnya.'
		],
		favorableConditions: [
			'Kondisi tanaman yang mengalami stres air atau kekurangan unsur hara.',
			'Luka pada batang dan cabang yang menjadi tempat masuknya patogen.',
			'Jaringan tanaman yang melemah akibat kondisi lingkungan yang tidak mendukung.',
			'Keberadaan jamur laten di dalam jaringan tanaman.'
		],
		transmission: [
			'Penyebaran spora melalui percikan air hujan.',
			'Penyebaran melalui angin dan air.',
			'Infeksi melalui luka pada batang atau cabang.',
			'Penggunaan alat pemangkasan yang terkontaminasi.'
		],
		prevention: [
			'Gunakan bahan tanam yang sehat.',
			'Hindari kerusakan mekanis pada batang dan cabang.',
			'Jaga ketersediaan air dan unsur hara agar tanaman tidak mengalami stres.',
			'Lakukan pemangkasan secara tepat dan sterilkan peralatan.',
			'Pantau kondisi ranting dan cabang secara berkala.'
		],
		solutions: [
			'Pangkas cabang yang terinfeksi hingga mencapai jaringan yang sehat.',
			'Musnahkan bagian tanaman yang telah dipangkas.',
			'Lindungi luka pemangkasan menggunakan bahan pelindung yang sesuai.',
			'Perbaiki pengelolaan air dan unsur hara tanaman.',
			'Gunakan fungisida yang terdaftar dan direkomendasikan untuk patogen penyebab mati pucuk.'
		],
		references: [
			{
				title:
					'Identification, pathogenicity and management of Lasiodiplodia theobromae associated with dieback and gummosis of mango in Himachal Pradesh, India',
				year: 2025,
				journal: 'Archives of Phytopathology and Plant Protection',
				doi: '10.1080/03235408.2025.2484838',
				url: 'https://doi.org/10.1080/03235408.2025.2484838'
			}
		],
		imagePath: '/images/die-back/die-back-#.jpg',
		show: true
	},
	{
		name: 'Gall Midge',
		category: 'pest',
		description:
			'Gall midge merupakan kelompok serangga kecil yang larvanya hidup di dalam jaringan tanaman dan merangsang terbentuknya puru. Serangan pada daun dapat menyebabkan perubahan bentuk dan kerusakan jaringan.',
		cause:
			'Disebabkan oleh lalat pembentuk puru dari genus <i>Procontarinia</i>, terutama <i>Procontarinia robusta</i> dan <i>Procontarinia matteiana</i>.',
		symptom: [
			'Muncul benjolan kecil atau puru pada permukaan daun akibat aktivitas larva di dalam jaringan.',
			'Puru dapat berbentuk bulat atau kerucut kecil dan berwarna hijau, kemerahan, cokelat, hingga kehitaman.',
			'Pada beberapa spesies, puru tampak menonjol pada permukaan atas daun.',
			'Daun yang terserang dapat mengalami perubahan bentuk, menggulung, dan menjadi tidak rata.',
			'Serangan berat dapat menyebabkan kerusakan jaringan daun secara luas.',
			'Daun yang mengalami infestasi berat dapat mengering dan gugur sebelum waktunya.'
		],
		favorableConditions: [
			'Ketersediaan daun muda sebagai tempat perkembangan larva.',
			'Periode pertumbuhan tunas baru.',
			'Keberadaan tanaman inang yang mendukung siklus hidup serangga.'
		],
		transmission: [
			'Penyebaran serangga dewasa melalui perpindahan antar tanaman.',
			'Perpindahan serangga melalui angin.',
			'Pemindahan bibit atau bahan tanam yang telah terinfestasi.'
		],
		prevention: [
			'Periksa daun muda secara berkala untuk mendeteksi puru sejak awal.',
			'Gunakan bibit yang sehat dan bebas dari infestasi.',
			'Jaga kebersihan kebun dan musnahkan bagian tanaman yang terinfestasi.',
			'Pantau populasi serangga dewasa selama periode pertumbuhan tunas baru.',
			'Hindari pemindahan tanaman yang menunjukkan tanda infestasi.'
		],
		solutions: [
			'Pangkas dan musnahkan bagian tanaman yang mengalami infestasi berat.',
			'Lakukan pemantauan terhadap keberadaan serangga dewasa.',
			'Kelola sisa tanaman dan lingkungan kebun untuk mengurangi tempat perkembangan hama.',
			'Manfaatkan musuh alami apabila tersedia dan telah teridentifikasi.',
			'Gunakan insektisida yang terdaftar dan sesuai dengan jenis hama apabila diperlukan.'
		],
		references: [
			{
				title:
					'Abundance, distribution mapping and DNA barcoding of Procontarinia robusta (Diptera: Cecidomyiidae), a mango gall midge in Bali, Indonesia',
				authors: 'Susila et al.',
				year: 2023,
				journal: 'Biodiversitas Journal of Biological Diversity',
				doi: '10.13057/biodiv/d231241',
				url: 'https://doi.org/10.13057/biodiv/d231241'
			}
		],
		imagePath: '/images/gall-midge/gall-midge-#.jpg',
		show: true
	},
	{
		name: 'Healthy',
		category: 'healthy',
		description:
			'Daun mangga dalam kondisi sehat dan tidak menunjukkan gejala visual serangan penyakit maupun hama. Daun memiliki warna dan bentuk yang normal sesuai dengan tahap pertumbuhannya.',
		symptom: [
			'Permukaan daun relatif halus dan tidak menunjukkan bercak abnormal.',
			'Warna daun hijau merata sesuai tingkat kematangannya.',
			'Tulang daun terlihat jelas dan memiliki bentuk normal.',
			'Tidak ditemukan jaringan nekrotik atau bagian daun yang mengering secara tidak normal.',
			'Tidak ditemukan puru, lubang, bekas gigitan, atau kerusakan akibat serangga.',
			'Bentuk daun berkembang secara normal tanpa deformasi yang mencolok.'
		],
		prevention: [
			'Jaga keseimbangan unsur hara dan ketersediaan air.',
			'Lakukan pemangkasan dan pemeliharaan tanaman secara rutin.',
			'Jaga kebersihan area perkebunan.',
			'Lakukan pemantauan berkala terhadap gejala penyakit dan serangan hama.',
			'Gunakan bibit yang sehat dan berkualitas.'
		],
		solutions: [
			'Tidak memerlukan penanganan khusus selama daun tetap dalam kondisi sehat.',
			'Pertahankan pemeliharaan tanaman secara rutin.',
			'Lakukan pemeriksaan ulang apabila mulai ditemukan perubahan warna, bercak, atau kerusakan daun.'
		],
		references: [],
		imagePath: '/images/healthy/healthy-#.jpg',
		show: true
	},
	{
		name: 'Powdery Mildew',
		category: 'disease',
		description:
			'Embun tepung merupakan penyakit jamur yang menyerang jaringan muda tanaman mangga, terutama daun, malai bunga, dan buah muda. Penyakit ini ditandai dengan munculnya lapisan putih menyerupai tepung pada permukaan tanaman.',
		cause:
			'Disebabkan oleh jamur <i>Pseudoidium anacardii</i>, yang dalam literatur terdahulu dikenal sebagai <i>Oidium mangiferae</i>.',
		symptom: [
			'Muncul lapisan putih menyerupai tepung pada permukaan daun muda.',
			'Lapisan jamur dapat menyebar pada permukaan daun dan jaringan tanaman yang masih muda.',
			'Daun muda dapat mengalami perubahan bentuk, menggulung, dan tumbuh tidak normal.',
			'Pada tahap lanjut, jaringan daun yang terinfeksi dapat berubah warna menjadi cokelat dan mengalami nekrosis.',
			'Infeksi juga dapat menyerang malai bunga dan buah muda sehingga menyebabkan bunga atau buah gugur.',
			'Serangan berat dapat menghambat perkembangan daun muda dan menurunkan produktivitas tanaman.'
		],
		favorableConditions: [
			'Kondisi kelembapan udara yang mendukung perkembangan jamur.',
			'Pertumbuhan jaringan muda pada tanaman mangga.',
			'Kondisi lingkungan yang mendukung perkecambahan dan penyebaran spora.',
			'Periode pembungaan dan pembentukan buah muda.'
		],
		transmission: [
			'Penyebaran spora melalui angin.',
			'Perpindahan spora ke jaringan tanaman yang masih muda.',
			'Penyebaran dari tanaman yang telah terinfeksi ke tanaman di sekitarnya.'
		],
		prevention: [
			'Pilih varietas yang memiliki tingkat ketahanan lebih baik apabila tersedia.',
			'Lakukan pemangkasan untuk memperbaiki sirkulasi udara.',
			'Pantau daun muda dan malai bunga secara berkala.',
			'Hindari pemberian pupuk nitrogen secara berlebihan.',
			'Lakukan pengendalian sejak gejala awal mulai ditemukan.'
		],
		solutions: [
			'Pangkas bagian tanaman yang mengalami infeksi berat apabila diperlukan.',
			'Gunakan fungisida berbahan aktif sulfur atau bahan aktif lain yang direkomendasikan untuk embun tepung pada mangga.',
			'Lakukan pengendalian berdasarkan tingkat serangan dan petunjuk penggunaan produk.',
			'Pertimbangkan penggunaan metode pengendalian hayati sebagai bagian dari pengendalian terpadu.',
			'Pantau perkembangan penyakit setelah tindakan pengendalian dilakukan.'
		],
		references: [
			{
				title:
					'Powdery mildew of mango: Etiology, epidemiology and integrated management strategies',
				authors: 'Sangeetha, Supriya, and Sriram',
				year: 2026,
				journal: 'Pest Management in Horticultural Ecosystems',
				url: 'https://pmhe.in/index.php/pmhe/article/view/824'
			}
		],
		imagePath: '/images/powdery-mildew/powdery-mildew-#.jpg',
		show: true
	},
	{
		name: 'Sooty Mould',
		category: 'disease',
		description:
			'Embun jelaga merupakan kondisi pertumbuhan jamur berwarna hitam pada permukaan daun, ranting, dan buah. Pertumbuhannya umumnya berkaitan dengan embun madu yang dihasilkan oleh serangga pengisap cairan tanaman.',
		cause:
			'Disebabkan oleh kelompok jamur jelaga, antara lain <i>Capnodium</i> spp. dan <i>Meliola</i> spp. Pertumbuhannya berkaitan dengan keberadaan embun madu dari serangga penghasil honeydew.',
		symptom: [
			'Muncul lapisan berwarna hitam menyerupai jelaga pada permukaan daun.',
			'Lapisan jamur dapat menutupi sebagian atau seluruh permukaan daun.',
			'Pada serangan berat, lapisan hitam juga dapat ditemukan pada ranting dan buah.',
			'Permukaan daun tampak kotor, kusam, dan kehilangan warna hijau normal.',
			'Lapisan jamur mengurangi jumlah cahaya yang diterima daun sehingga dapat menghambat fotosintesis.',
			'Lapisan hitam pada buah dapat menurunkan kualitas dan nilai jual hasil panen.'
		],
		favorableConditions: [
			'Keberadaan serangga penghasil embun madu seperti kutu daun, kutu putih, dan kutu sisik.',
			'Kondisi tanaman dengan populasi serangga pengisap cairan yang tinggi.',
			'Kondisi tajuk yang rapat dan sirkulasi udara yang kurang baik.',
			'Ketersediaan embun madu pada permukaan daun dan ranting.'
		],
		transmission: [
			'Penyebaran spora jamur melalui angin.',
			'Penyebaran spora melalui percikan air.',
			'Pertumbuhan jamur pada permukaan tanaman yang mengandung embun madu.',
			'Penyebaran serangga penghasil embun madu ke tanaman lain yang kemudian mendukung pertumbuhan jamur.'
		],
		prevention: [
			'Pantau dan kendalikan populasi serangga penghasil embun madu.',
			'Kendalikan populasi semut yang melindungi serangga penghasil embun madu.',
			'Lakukan pemangkasan tajuk untuk memperbaiki sirkulasi udara.',
			'Jaga kebersihan kebun dan lakukan pemantauan tanaman secara berkala.',
			'Hindari pemberian pupuk nitrogen secara berlebihan.'
		],
		solutions: [
			'Identifikasi dan kendalikan serangga penghasil embun madu sebagai sumber utama masalah.',
			'Bersihkan lapisan jamur pada daun apabila memungkinkan tanpa merusak jaringan tanaman.',
			'Pangkas bagian tanaman yang terlalu rapat untuk meningkatkan sirkulasi udara.',
			'Manfaatkan musuh alami untuk membantu mengendalikan populasi serangga pengisap cairan.',
			'Gunakan minyak hortikultura atau metode pengendalian lain yang sesuai untuk mengurangi populasi serangga.',
			'Fokuskan pengendalian pada serangga penghasil embun madu, bukan hanya pada lapisan jamur.'
		],
		references: [
			{
				title:
					'Final report for the non-regulated analysis of existing policy for fresh mango fruit from Indonesia, Thailand and Vietnam',
				year: 2011,
				journal: 'Australian Government Department of Agriculture',
				url: 'https://www.agriculture.gov.au/sites/default/files/sitecollectiondocuments/biosecurity/risk-analysis/policy-scientific-reviews/non-regulated-mango-fruit-indo-thai-viet.pdf'
			}
		],
		imagePath: '/images/sooty-mould/sooty-mould-#.jpg',
		show: true
	}
];

export default DISEASE;

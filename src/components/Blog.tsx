import Image from 'next/image';
import styles from './Blog.module.css';

const blogs = [
  {
    id: 1,
    title: 'Understandable Care: From Simple Questions to Complex...',
    date: 'Oct 12, 2023',
    author: 'Dr. Maria Lee',
    category: 'Dental Care',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'When Does Your Child Need To See An Orthodontist?',
    date: 'Nov 05, 2023',
    author: 'Dr. James Low',
    category: 'Orthodontics',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Modern Dentistry: Advancements In New Technology',
    date: 'Dec 20, 2023',
    author: 'SmileCare Admin',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1598256989436-1e6dcb4e33d0?q=80&w=400&auto=format&fit=crop'
  }
];

export default function Blog() {
  return (
    <section className={styles.blogSection} id="blog">
      <div className={`container ${styles.container}`}>
        
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>📝</span>
            <span>Blog</span>
          </div>
          <h2 className={styles.title}>
            Latest <span className={styles.highlight}>blog</span> from us
          </h2>
        </div>

        {/* Blog Grid */}
        <div className={styles.grid}>
          {blogs.map((blog) => (
            <article key={blog.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image 
                  src={blog.image} 
                  alt={blog.title}
                  width={400}
                  height={250}
                  className={styles.image}
                />
                <div className={styles.categoryBadge}>{blog.category}</div>
              </div>
              
              <div className={styles.content}>
                <div className={styles.meta}>
                  <span>{blog.date}</span>
                  <span className={styles.metaDot}>•</span>
                  <span>{blog.author}</span>
                </div>
                <h3 className={styles.blogTitle}>
                  <a href="#">{blog.title}</a>
                </h3>
                <a href="#" className={styles.readMore}>
                  Read More &rarr;
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

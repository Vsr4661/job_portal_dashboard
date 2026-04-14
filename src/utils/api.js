export const fetchJobs = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    
    // Map posts to a job structure
    // Adding some deterministic pseudo-randomness for location, type, salary based on ID
    const locations = ['Remote', 'New York, NY', 'San Francisco, CA', 'London, UK', 'Berlin, Germany'];
    const types = ['Full-time', 'Part-time', 'Contract', 'Internship'];
    const englishTitles = [
      'Senior Frontend Developer', 'Backend Software Engineer', 'Full Stack Web Developer',
      'UX/UI Designer', 'Product Manager', 'Data Scientist', 'DevOps Engineer',
      'Marketing Specialist', 'Sales Representative', 'Customer Support Agent'
    ];
    const englishDescriptions = [
      'We are looking for an experienced professional to join our dynamic team. You will be responsible for building high-quality, scalable solutions and collaborating with cross-functional teams to deliver excellent product experiences.',
      'Join our fast-growing startup! We need a passionate individual who loves tackling complex problems. You will work on core modern architecture and help shape the future of our tech stack.',
      'Exciting opportunity for a driven individual. Your daily tasks will include writing clean code, reviewing peer workflows, and ensuring our application meets the highest performance standards.',
      'We are seeking a creative thinker to help us redesign our flagship product. You will bring innovative solutions to the table, making sure our platforms are accessible and visually stunning.'
    ];
    
    return posts.map(post => {
      const locationIdx = post.id % locations.length;
      const typeIdx = (post.id * 2) % types.length;
      const titleIdx = post.id % englishTitles.length;
      const descIdx = post.id % englishDescriptions.length;
      const baseSalary = 50000 + (post.id * 1000 % 100000);
      
      return {
        id: post.id.toString(),
        title: englishTitles[titleIdx],
        description: englishDescriptions[descIdx],
        location: locations[locationIdx],
        type: types[typeIdx],
        salary: `$${baseSalary.toLocaleString()} - $${(baseSalary + 20000).toLocaleString()}`,
        postedAt: new Date(Date.now() - (post.id * 86400000)).toISOString() // Mock past dates
      };
    });
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return [];
  }
};

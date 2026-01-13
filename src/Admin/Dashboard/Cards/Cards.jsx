import React from 'react';
import { motion } from 'framer-motion';
import { Users, GraduationCap, BookOpen, IndianRupee , TrendingUp, UserCheck, ArrowUp } from 'lucide-react';

const DashboardCards = () => {
  const cardsData = [
    {
      id: 1,
      title: 'Total Users',
      value: '12,458',
      change: '+12%',
      icon: Users,
      color: '#8CC63F',
      lightColor: '#E8F5E8'
    },
    {
      id: 2,
      title: 'Teachers',
      value: '1,234',
      change: '+8%',
      icon: UserCheck,
      color: '#4A6A27',
      lightColor: '#EBF0E6'
    },
    {
      id: 3,
      title: 'Total Students',
      value: '10,847',
      change: '+15%',
      icon: GraduationCap,
      color: '#6B8E3F',
      lightColor: '#EDF2E8'
    },
    {
      id: 4,
      title: 'Total Courses',
      value: '356',
      change: '+5%',
      icon: BookOpen,
      color: '#8CC63F',
      lightColor: '#E8F5E8'
    },
    {
      id: 5,
      title: 'Revenue',
      value: '₹124,580',
      change: '+23%',
      icon: IndianRupee ,
      color: '#4A6A27',
      lightColor: '#EBF0E6'
    },
    {
      id: 6,
      title: 'Enrollment',
      value: '8,742',
      change: '-2%',
      icon: TrendingUp,
      color: '#DC2626',
      lightColor: '#FEE2E2'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  return (
    <div className="card-dashboard-wrapper">
      <div className="card-dashboard-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card-dashboard-header"
        >
          <h1 className="card-dashboard-title">Dashboard Overview</h1>
          {/* <p className="card-dashboard-subtitle">Monitor your educational platform performance</p> */}
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="card-grid"
        >
          {cardsData.map((card) => {
            const Icon = card.icon;
            const isPositive = !card.change.startsWith('-');
            
            return (
              <motion.div
                key={card.id}
                variants={itemVariants}
                whileHover={{ 
                  y: -6,
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
                className="card-item"
                style={{ 
                  '--card-color': card.color,
                  '--card-light-color': card.lightColor
                }}
              >
                <div className="card-content">
                  {/* Header */}
                  <div className="card-header">
                    <div className="card-icon-wrapper">
                      <Icon className="card-icon" />
                    </div>
                    <div className={`card-change ${isPositive ? 'card-change-positive' : 'card-change-negative'}`}>
                      <ArrowUp size={14} className={isPositive ? '' : 'card-arrow-down'} />
                      <span>{card.change}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="card-body">
                    <h3 className="card-title">{card.title}</h3>
                    <p className="card-value">{card.value}</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="card-footer">
                    <div className="card-progress">
                      <div 
                        className="card-progress-bar"
                        style={{ 
                          width: '70%',
                          backgroundColor: card.color
                        }}
                      ></div>
                    </div>
                    <span className="card-progress-text">70% growth</span>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="card-hover-border"></div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <style jsx>{`
        .card-dashboard-wrapper {
          width: 100%;
          background: #ffffff;
          padding: 2rem 1rem;
        }

        .card-dashboard-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .card-dashboard-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .card-dashboard-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, #8CC63F, #4A6A27);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .card-dashboard-subtitle {
          font-size: 1.1rem;
          color: #6b7280;
          font-weight: 500;
        }

        .card-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          padding: 0 1rem;
        }

        .card-item {
          background: white;
          border-radius: 20px;
          padding: 2rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          border: 1px solid #e5e7eb;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .card-item:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .card-content {
          position: relative;
          z-index: 2;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
        }

        .card-icon-wrapper {
          width: 60px;
          height: 60px;
          border-radius: 16px;
          background: var(--card-light-color);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .card-icon {
          width: 28px;
          height: 28px;
          color: var(--card-color);
        }

        .card-change {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.4rem 0.8rem;
          border-radius: 20px;
          background: white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .card-change-positive {
          color: #059669;
          background: #d1fae5;
        }

        .card-change-negative {
          color: #dc2626;
          background: #fecaca;
        }

        .card-arrow-down {
          transform: rotate(180deg);
        }

        .card-body {
          margin-bottom: 1.5rem;
        }

        .card-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.75rem;
        }

        .card-value {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1f2937;
          margin: 0;
          line-height: 1;
          background: linear-gradient(135deg, #1f2937, #374151);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .card-footer {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .card-progress {
          flex: 1;
          height: 6px;
          background: #f3f4f6;
          border-radius: 10px;
          overflow: hidden;
        }

        .card-progress-bar {
          height: 100%;
          border-radius: 10px;
          transition: width 0.6s ease;
          animation: progressAnimation 1.5s ease-out;
        }

        .card-progress-text {
          font-size: 0.8rem;
          color: #6b7280;
          font-weight: 600;
          min-width: 70px;
        }

        .card-hover-border {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--card-color);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .card-item:hover .card-hover-border {
          transform: scaleX(1);
        }

        @keyframes progressAnimation {
          from {
            width: 0%;
          }
          to {
            width: 70%;
          }
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .card-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .card-dashboard-wrapper {
            padding: 1.5rem 0.5rem;
          }

          .card-dashboard-title {
            font-size: 2rem;
          }

          .card-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
            padding: 0 0.5rem;
          }

          .card-item {
            padding: 1.5rem;
          }

          .card-value {
            font-size: 2rem;
          }

          .card-icon-wrapper {
            width: 50px;
            height: 50px;
          }

          .card-icon {
            width: 24px;
            height: 24px;
          }
        }

        @media (max-width: 480px) {
          .card-dashboard-title {
            font-size: 1.75rem;
          }

          .card-dashboard-subtitle {
            font-size: 1rem;
          }

          .card-item {
            padding: 1.25rem;
            border-radius: 16px;
          }

          .card-value {
            font-size: 1.75rem;
          }

          .card-header {
            margin-bottom: 1rem;
          }

          .card-body {
            margin-bottom: 1rem;
          }
        }

        /* Tablet specific */
        @media (min-width: 769px) and (max-width: 1024px) {
          .card-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Large screens */
        @media (min-width: 1025px) {
          .card-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (min-width: 1400px) {
          .card-dashboard-container {
            padding: 0 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardCards;
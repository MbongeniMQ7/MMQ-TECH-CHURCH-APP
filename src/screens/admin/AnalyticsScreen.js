import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function AnalyticsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('users');

  const analyticsData = {
    overview: {
      totalUsers: 2847,
      activeUsers: 1653,
      newUsers: 234,
      totalSessions: 5621,
      avgSessionDuration: '8m 32s',
      bounceRate: '23.4%',
      contentViews: 12847,
      downloadsCount: 3456,
    },
    growth: {
      usersGrowth: '+15.3%',
      sessionsGrowth: '+22.1%',
      contentGrowth: '+18.7%',
      downloadsGrowth: '+25.4%',
    },
    topContent: [
      { title: 'The Foundation of Faith', views: 1234, type: 'Video', category: 'Sermon' },
      { title: 'Walking in the Spirit', views: 987, type: 'Video', category: 'Teaching' },
      { title: 'Prayer Manual 2024', views: 756, type: 'PDF', category: 'Study Material' },
      { title: 'Unity in the Body', views: 645, type: 'Video', category: 'Fellowship' },
      { title: 'E-Magazine 2024', views: 534, type: 'PDF', category: 'Magazine' },
    ],
    userActivity: [
      { hour: '6AM', users: 120 },
      { hour: '8AM', users: 280 },
      { hour: '10AM', users: 450 },
      { hour: '12PM', users: 620 },
      { hour: '2PM', users: 580 },
      { hour: '4PM', users: 710 },
      { hour: '6PM', users: 890 },
      { hour: '8PM', users: 750 },
      { hour: '10PM', users: 420 },
    ],
    demographics: {
      ageGroups: [
        { range: '18-25', percentage: 18 },
        { range: '26-35', percentage: 32 },
        { range: '36-45', percentage: 25 },
        { range: '46-55', percentage: 15 },
        { range: '55+', percentage: 10 },
      ],
      locations: [
        { country: 'Zimbabwe', users: 1245, percentage: 43.7 },
        { country: 'South Africa', users: 678, percentage: 23.8 },
        { country: 'United Kingdom', users: 234, percentage: 8.2 },
        { country: 'United States', users: 187, percentage: 6.6 },
        { country: 'Australia', users: 156, percentage: 5.5 },
        { country: 'Others', users: 347, percentage: 12.2 },
      ],
    },
    engagement: {
      chatMessages: 15234,
      prayerRequests: 456,
      eventAttendance: 1234,
      downloadRate: 67.8,
      shareRate: 23.4,
      returnVisitors: 78.9,
    },
  };

  const periods = [
    { key: '1d', label: 'Today' },
    { key: '7d', label: '7 Days' },
    { key: '30d', label: '30 Days' },
    { key: '90d', label: '3 Months' },
    { key: '1y', label: '1 Year' },
  ];

  const metrics = [
    { key: 'users', label: 'Users', icon: 'people', color: '#4169E1' },
    { key: 'content', label: 'Content', icon: 'library', color: '#32CD32' },
    { key: 'engagement', label: 'Engagement', icon: 'heart', color: '#FF6347' },
    { key: 'growth', label: 'Growth', icon: 'trending-up', color: '#9370DB' },
  ];

  const overviewStats = [
    { label: 'Total Users', value: analyticsData.overview.totalUsers.toLocaleString(), icon: 'people', color: '#4169E1', growth: analyticsData.growth.usersGrowth },
    { label: 'Active Users', value: analyticsData.overview.activeUsers.toLocaleString(), icon: 'pulse', color: '#32CD32', growth: '+12.5%' },
    { label: 'New Users', value: analyticsData.overview.newUsers.toLocaleString(), icon: 'person-add', color: '#FF6347', growth: '+18.9%' },
    { label: 'Total Sessions', value: analyticsData.overview.totalSessions.toLocaleString(), icon: 'time', color: '#9370DB', growth: analyticsData.growth.sessionsGrowth },
  ];

  const engagementStats = [
    { label: 'Content Views', value: analyticsData.overview.contentViews.toLocaleString(), icon: 'eye', color: '#FF8C00' },
    { label: 'Downloads', value: analyticsData.overview.downloadsCount.toLocaleString(), icon: 'download', color: '#20B2AA' },
    { label: 'Chat Messages', value: analyticsData.engagement.chatMessages.toLocaleString(), icon: 'chatbubbles', color: '#DA70D6' },
    { label: 'Prayer Requests', value: analyticsData.engagement.prayerRequests.toLocaleString(), icon: 'heart', color: '#F4A460' },
  ];

  const renderChart = (data, maxValue, color) => (
    <View style={styles.chartContainer}>
      {data.map((item, index) => {
        const height = (item.users / maxValue) * 100;
        return (
          <View key={index} style={styles.chartBarContainer}>
            <View style={[styles.chartBar, { height: `${height}%`, backgroundColor: color }]} />
            <Text style={styles.chartLabel}>{item.hour}</Text>
          </View>
        );
      })}
    </View>
  );

  const renderPieChart = (data, total) => (
    <View style={styles.pieChartContainer}>
      {data.map((item, index) => (
        <View key={index} style={styles.pieChartItem}>
          <View style={[styles.pieChartColor, { backgroundColor: `hsl(${index * 60}, 70%, 60%)` }]} />
          <Text style={styles.pieChartLabel}>{item.range || item.country}</Text>
          <Text style={styles.pieChartValue}>{item.percentage}%</Text>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#9370DB', '#DA70D6']}
        style={styles.header}
      >
        <Ionicons name="analytics" size={40} color="#FFFFFF" />
        <Text style={styles.headerTitle}>Analytics Dashboard</Text>
        <Text style={styles.headerSubtitle}>
          Monitor app performance and user engagement
        </Text>
      </LinearGradient>

      {/* Period Selector */}
      <View style={styles.periodContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period.key}
              style={[
                styles.periodBtn,
                selectedPeriod === period.key && styles.activePeriodBtn
              ]}
              onPress={() => setSelectedPeriod(period.key)}
            >
              <Text style={[
                styles.periodText,
                selectedPeriod === period.key && styles.activePeriodText
              ]}>
                {period.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content}>
        {/* Overview Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.statsGrid}>
            {overviewStats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <View style={styles.statHeader}>
                  <Ionicons name={stat.icon} size={24} color={stat.color} />
                  <View style={styles.growthBadge}>
                    <Ionicons name="trending-up" size={12} color="#32CD32" />
                    <Text style={styles.growthText}>{stat.growth}</Text>
                  </View>
                </View>
                <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* User Activity Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>User Activity (Hourly)</Text>
          <View style={styles.chartCard}>
            {renderChart(analyticsData.userActivity, 1000, '#4169E1')}
          </View>
        </View>

        {/* Engagement Metrics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Engagement Metrics</Text>
          <View style={styles.statsGrid}>
            {engagementStats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <Ionicons name={stat.icon} size={24} color={stat.color} />
                <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Top Content */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Content</Text>
          <View style={styles.contentList}>
            {analyticsData.topContent.map((content, index) => (
              <View key={index} style={styles.contentItem}>
                <View style={styles.contentRank}>
                  <Text style={styles.rankNumber}>{index + 1}</Text>
                </View>
                <View style={styles.contentInfo}>
                  <Text style={styles.contentTitle}>{content.title}</Text>
                  <View style={styles.contentMeta}>
                    <Text style={styles.contentType}>{content.type}</Text>
                    <Text style={styles.contentCategory}>{content.category}</Text>
                  </View>
                </View>
                <View style={styles.contentViews}>
                  <Ionicons name="eye" size={14} color="#666666" />
                  <Text style={styles.viewsCount}>{content.views}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Demographics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Demographics</Text>
          
          <View style={styles.demographicsContainer}>
            <View style={styles.demographicCard}>
              <Text style={styles.demographicTitle}>Age Groups</Text>
              {renderPieChart(analyticsData.demographics.ageGroups)}
            </View>
            
            <View style={styles.demographicCard}>
              <Text style={styles.demographicTitle}>Top Locations</Text>
              {analyticsData.demographics.locations.slice(0, 5).map((location, index) => (
                <View key={index} style={styles.locationItem}>
                  <Text style={styles.locationCountry}>{location.country}</Text>
                  <View style={styles.locationBar}>
                    <View style={[
                      styles.locationFill,
                      { width: `${location.percentage}%`, backgroundColor: `hsl(${index * 45}, 60%, 55%)` }
                    ]} />
                  </View>
                  <Text style={styles.locationUsers}>{location.users}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Key Performance Indicators */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Performance Indicators</Text>
          <View style={styles.kpiContainer}>
            <View style={styles.kpiCard}>
              <View style={styles.kpiHeader}>
                <Ionicons name="time" size={20} color="#4169E1" />
                <Text style={styles.kpiTitle}>Avg. Session Duration</Text>
              </View>
              <Text style={styles.kpiValue}>{analyticsData.overview.avgSessionDuration}</Text>
            </View>
            
            <View style={styles.kpiCard}>
              <View style={styles.kpiHeader}>
                <Ionicons name="exit" size={20} color="#FF6347" />
                <Text style={styles.kpiTitle}>Bounce Rate</Text>
              </View>
              <Text style={styles.kpiValue}>{analyticsData.overview.bounceRate}</Text>
            </View>
            
            <View style={styles.kpiCard}>
              <View style={styles.kpiHeader}>
                <Ionicons name="return-down-back" size={20} color="#32CD32" />
                <Text style={styles.kpiTitle}>Return Visitors</Text>
              </View>
              <Text style={styles.kpiValue}>{analyticsData.engagement.returnVisitors}%</Text>
            </View>
            
            <View style={styles.kpiCard}>
              <View style={styles.kpiHeader}>
                <Ionicons name="download" size={20} color="#9370DB" />
                <Text style={styles.kpiTitle}>Download Rate</Text>
              </View>
              <Text style={styles.kpiValue}>{analyticsData.engagement.downloadRate}%</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F0',
  },
  header: {
    padding: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 15,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.9,
  },
  periodContainer: {
    padding: 20,
  },
  periodBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    elevation: 1,
  },
  activePeriodBtn: {
    backgroundColor: '#9370DB',
  },
  periodText: {
    fontSize: 12,
    color: '#9370DB',
    fontWeight: '600',
  },
  activePeriodText: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    width: (width - 60) / 2,
    marginBottom: 15,
    elevation: 2,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  growthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FFF0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  growthText: {
    fontSize: 10,
    color: '#32CD32',
    fontWeight: 'bold',
    marginLeft: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    elevation: 2,
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 120,
    paddingBottom: 20,
  },
  chartBarContainer: {
    alignItems: 'center',
    flex: 1,
  },
  chartBar: {
    width: 20,
    backgroundColor: '#4169E1',
    borderRadius: 2,
    marginBottom: 5,
  },
  chartLabel: {
    fontSize: 10,
    color: '#666666',
    transform: [{ rotate: '-45deg' }],
  },
  contentList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 2,
  },
  contentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  contentRank: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#9370DB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rankNumber: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  contentInfo: {
    flex: 1,
  },
  contentTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  contentMeta: {
    flexDirection: 'row',
  },
  contentType: {
    fontSize: 11,
    color: '#4169E1',
    marginRight: 10,
  },
  contentCategory: {
    fontSize: 11,
    color: '#666666',
  },
  contentViews: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewsCount: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 4,
  },
  demographicsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  demographicCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    flex: 0.48,
    elevation: 2,
  },
  demographicTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 10,
  },
  pieChartContainer: {
    paddingVertical: 10,
  },
  pieChartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  pieChartColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  pieChartLabel: {
    flex: 1,
    fontSize: 11,
    color: '#666666',
  },
  pieChartValue: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#2C2C2C',
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationCountry: {
    fontSize: 11,
    color: '#2C2C2C',
    width: 60,
  },
  locationBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    marginHorizontal: 8,
  },
  locationFill: {
    height: '100%',
    borderRadius: 4,
  },
  locationUsers: {
    fontSize: 11,
    color: '#666666',
    width: 30,
    textAlign: 'right',
  },
  kpiContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  kpiCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    width: (width - 60) / 2,
    marginBottom: 15,
    elevation: 2,
  },
  kpiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  kpiTitle: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 8,
    flex: 1,
  },
  kpiValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C2C',
  },
});

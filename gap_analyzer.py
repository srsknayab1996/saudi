#!/usr/bin/env python3
"""
Gap Analysis and Visualization Module
====================================

Advanced gap analysis and visualization tools for the NCA-ECC
Workforce Optimization System using Pandas, matplotlib, and seaborn.

Author: Lucky
Version: 1.0
"""

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from typing import Dict, List, Optional
import warnings
warnings.filterwarnings('ignore')

class GapAnalyzer:
    """Advanced gap analysis and visualization for cybersecurity workforce optimization."""
    
    def __init__(self, optimizer):
        """Initialize gap analyzer with workforce optimizer instance."""
        self.optimizer = optimizer
        self.nca_controls = optimizer.nca_controls
        self.scywf_roles = optimizer.scywf_roles
        self.mapping_matrix = optimizer.mapping_matrix
        
    def perform_comprehensive_gap_analysis(self) -> Dict:
        """Perform comprehensive gap analysis across multiple dimensions."""
        print("🔍 Performing comprehensive gap analysis...")
        
        return {
            'coverage_gaps': self._analyze_coverage_gaps(),
            'skill_gaps': self._analyze_skill_gaps(),
            'cost_gaps': self._analyze_cost_gaps(),
            'single_points_of_failure': self._identify_single_points_of_failure(),
            'recommendations': self._generate_recommendations()
        }
    
    def _analyze_coverage_gaps(self) -> Dict:
        """Analyze control coverage gaps."""
        control_coverage = []
        for j, control in self.nca_controls.iterrows():
            covering_roles = []
            for i, role in self.scywf_roles.iterrows():
                if self.mapping_matrix[i, j] == 1:
                    covering_roles.append(role['name'])
            
            control_coverage.append({
                'control_id': control['id'],
                'control_name': control['name'],
                'priority': control['priority'],
                'coverage_count': len(covering_roles),
                'is_covered': len(covering_roles) > 0,
                'covering_roles': covering_roles
            })
        
        coverage_df = pd.DataFrame(control_coverage)
        total_controls = len(self.nca_controls)
        covered_controls = coverage_df['is_covered'].sum()
        
        return {
            'total_controls': total_controls,
            'covered_controls': covered_controls,
            'coverage_percentage': (covered_controls / total_controls) * 100,
            'uncovered_controls': coverage_df[~coverage_df['is_covered']]['control_id'].tolist(),
            'coverage_dataframe': coverage_df
        }
    
    def _analyze_skill_gaps(self) -> Dict:
        """Analyze skill gaps across roles and controls."""
        control_skill_requirements = {
            'ECC-01': ['Asset Management', 'Risk Assessment', 'Inventory Management'],
            'ECC-02': ['Data Privacy', 'Compliance', 'Data Classification'],
            'ECC-03': ['Security Architecture', 'System Design', 'Integration'],
            'ECC-04': ['Identity Management', 'Access Control', 'Authentication'],
            'ECC-05': ['Vulnerability Assessment', 'Threat Analysis', 'Risk Management'],
            'ECC-06': ['Threat Intelligence', 'Situational Awareness', 'Monitoring'],
            'ECC-07': ['SIEM', 'Log Analysis', 'Event Correlation'],
            'ECC-08': ['Incident Response', 'Crisis Management', 'Forensics'],
            'ECC-09': ['Business Continuity', 'Disaster Recovery', 'Planning'],
            'ECC-10': ['Network Security', 'Firewall Management', 'Infrastructure'],
            'ECC-11': ['Security Assessment', 'Penetration Testing', 'Audit'],
            'ECC-12': ['Vendor Management', 'Third-party Risk', 'Contracts']
        }
        
        all_required_skills = set()
        all_available_skills = set()
        
        for role_skills in self.scywf_roles['skills']:
            all_available_skills.update(role_skills)
        
        for control_skills in control_skill_requirements.values():
            all_required_skills.update(control_skills)
        
        missing_skills = all_required_skills - all_available_skills
        
        return {
            'overall_missing_skills': list(missing_skills),
            'total_required_skills': len(all_required_skills),
            'total_available_skills': len(all_available_skills),
            'overall_skill_coverage': len(all_available_skills) / len(all_required_skills) * 100
        }
    
    def _analyze_cost_gaps(self) -> Dict:
        """Analyze cost efficiency and optimization opportunities."""
        role_cost_efficiency = []
        for i, role in self.scywf_roles.iterrows():
            controls_covered = np.sum(self.mapping_matrix[i, :])
            cost_per_control = role['annual_cost'] / controls_covered if controls_covered > 0 else float('inf')
            efficiency_score = controls_covered / role['annual_cost'] * 100000
            
            role_cost_efficiency.append({
                'role_id': role['id'],
                'role_name': role['name'],
                'annual_cost': role['annual_cost'],
                'controls_covered': controls_covered,
                'efficiency_score': efficiency_score
            })
        
        cost_df = pd.DataFrame(role_cost_efficiency)
        avg_efficiency = cost_df['efficiency_score'].mean()
        low_efficiency_roles = cost_df[cost_df['efficiency_score'] < avg_efficiency * 0.7]
        
        return {
            'role_cost_efficiency': cost_df,
            'average_efficiency': avg_efficiency,
            'low_efficiency_roles': low_efficiency_roles,
            'total_workforce_cost': cost_df['annual_cost'].sum()
        }
    
    def _identify_single_points_of_failure(self) -> List:
        """Identify controls that depend on single roles (SPOFs)."""
        spofs = []
        for j, control in self.nca_controls.iterrows():
            covering_roles_idx = np.where(self.mapping_matrix[:, j] == 1)[0]
            
            if len(covering_roles_idx) == 1:
                role_idx = covering_roles_idx[0]
                role_info = self.scywf_roles.iloc[role_idx]
                
                spofs.append({
                    'control_id': control['id'],
                    'control_name': control['name'],
                    'priority': control['priority'],
                    'dependent_role': role_info['name']
                })
        
        return spofs
    
    def _generate_recommendations(self) -> List:
        """Generate actionable recommendations based on gap analysis."""
        recommendations = []
        
        # Coverage gaps
        coverage_gaps = self._analyze_coverage_gaps()
        if coverage_gaps['uncovered_controls']:
            recommendations.append({
                'type': 'coverage',
                'priority': 'high',
                'title': 'Address Uncovered Controls',
                'description': f"Implement coverage for {len(coverage_gaps['uncovered_controls'])} uncovered controls"
            })
        
        # Single points of failure
        spofs = self._identify_single_points_of_failure()
        if spofs:
            recommendations.append({
                'type': 'redundancy',
                'priority': 'critical',
                'title': 'Eliminate Single Points of Failure',
                'description': f"Add redundancy for {len(spofs)} controls with single role dependency"
            })
        
        return recommendations
    
    def cluster_roles(self, n_clusters: int = 4) -> Dict:
        """Perform role clustering based on multiple attributes."""
        print(f"🔄 Performing role clustering (k={n_clusters})...")
        
        # Prepare features for clustering
        features = []
        for i, role in self.scywf_roles.iterrows():
            feature_vector = [
                role['annual_cost'],
                len(role['skills']),
                len(role['controls']),
                role['experience_years']
            ]
            features.append(feature_vector)
        
        features_array = np.array(features)
        scaler = StandardScaler()
        features_scaled = scaler.fit_transform(features_array)
        
        # Perform K-means clustering
        kmeans = KMeans(n_clusters=n_clusters, random_state=42)
        cluster_labels = kmeans.fit_predict(features_scaled)
        
        # Add cluster labels to roles dataframe
        roles_clustered = self.scywf_roles.copy()
        roles_clustered['cluster'] = cluster_labels
        
        # PCA for visualization
        pca = PCA(n_components=2)
        features_pca = pca.fit_transform(features_scaled)
        
        return {
            'clustered_roles': roles_clustered,
            'pca_features': features_pca,
            'cluster_labels': cluster_labels,
            'explained_variance_ratio': pca.explained_variance_ratio_
        }
    
    def create_visualizations(self, save_path: Optional[str] = None) -> None:
        """Create comprehensive visualizations for gap analysis."""
        print("📊 Creating visualizations...")
        
        plt.style.use('seaborn-v0_8')
        fig = plt.figure(figsize=(16, 12))
        
        # 1. Coverage Heatmap
        ax1 = plt.subplot(2, 3, 1)
        sns.heatmap(self.mapping_matrix, 
                   xticklabels=self.nca_controls['id'].tolist(),
                   yticklabels=self.scywf_roles['name'].str[:15],
                   cmap='RdYlGn', 
                   annot=True, 
                   fmt='.0f',
                   ax=ax1)
        ax1.set_title('Role-Control Coverage Heatmap', fontweight='bold')
        
        # 2. Cost Distribution
        ax2 = plt.subplot(2, 3, 2)
        cost_by_level = self.scywf_roles.groupby('level')['annual_cost'].sum()
        ax2.pie(cost_by_level.values, labels=cost_by_level.index, autopct='%1.1f%%')
        ax2.set_title('Cost Distribution by Role Level', fontweight='bold')
        
        # 3. Role Efficiency
        ax3 = plt.subplot(2, 3, 3)
        efficiency_data = []
        for i, role in self.scywf_roles.iterrows():
            controls_covered = np.sum(self.mapping_matrix[i, :])
            efficiency = controls_covered / role['annual_cost'] * 100000
            efficiency_data.append(efficiency)
        
        ax3.barh(self.scywf_roles['name'].str[:10], efficiency_data, color='skyblue')
        ax3.set_title('Role Efficiency', fontweight='bold')
        ax3.set_xlabel('Efficiency Score')
        
        # 4. Gap Analysis
        ax4 = plt.subplot(2, 3, 4)
        gap_analysis = self.perform_comprehensive_gap_analysis()
        coverage_data = gap_analysis['coverage_gaps']
        
        values = [coverage_data['covered_controls'], 
                 coverage_data['total_controls'] - coverage_data['covered_controls']]
        ax4.pie(values, labels=['Covered', 'Uncovered'], autopct='%1.1f%%',
               colors=['#2ED573', '#FF4757'])
        ax4.set_title('Overall Control Coverage', fontweight='bold')
        
        # 5. Cost vs Coverage
        ax5 = plt.subplot(2, 3, 5)
        costs = self.scywf_roles['annual_cost'].values
        coverages = [np.sum(self.mapping_matrix[i, :]) for i in range(len(self.scywf_roles))]
        
        ax5.scatter(costs, coverages, c=range(len(costs)), cmap='viridis', s=100, alpha=0.7)
        ax5.set_xlabel('Annual Cost ($)')
        ax5.set_ylabel('Controls Covered')
        ax5.set_title('Cost vs Coverage Analysis', fontweight='bold')
        
        # 6. Clustering Visualization
        ax6 = plt.subplot(2, 3, 6)
        clustering_results = self.cluster_roles(n_clusters=4)
        pca_features = clustering_results['pca_features']
        cluster_labels = clustering_results['cluster_labels']
        
        ax6.scatter(pca_features[:, 0], pca_features[:, 1], 
                   c=cluster_labels, cmap='tab10', s=100, alpha=0.7)
        ax6.set_title('Role Clustering (PCA)', fontweight='bold')
        
        plt.tight_layout()
        
        if save_path:
            plt.savefig(save_path, dpi=300, bbox_inches='tight')
            print(f"📁 Visualizations saved to {save_path}")
        
        plt.show()
    
    def generate_report(self) -> str:
        """Generate a comprehensive gap analysis report."""
        gap_analysis = self.perform_comprehensive_gap_analysis()
        
        report = f"""
# NCA-ECC Workforce Gap Analysis Report
Generated: {pd.Timestamp.now().strftime('%Y-%m-%d %H:%M:%S')}

## Executive Summary
- Total Controls: {gap_analysis['coverage_gaps']['total_controls']}
- Covered Controls: {gap_analysis['coverage_gaps']['covered_controls']}
- Coverage Rate: {gap_analysis['coverage_gaps']['coverage_percentage']:.1f}%
- Single Points of Failure: {len(gap_analysis['single_points_of_failure'])}

## Coverage Gaps
"""
        
        if gap_analysis['coverage_gaps']['uncovered_controls']:
            report += f"❌ Uncovered Controls: {', '.join(gap_analysis['coverage_gaps']['uncovered_controls'])}\n"
        else:
            report += "✅ All controls have coverage\n"
        
        report += f"""
## Single Points of Failure
"""
        
        for spof in gap_analysis['single_points_of_failure']:
            report += f"⚠️ {spof['control_id']} depends solely on {spof['dependent_role']}\n"
        
        report += f"""
## Recommendations
"""
        
        for rec in gap_analysis['recommendations']:
            report += f"• {rec['title']}: {rec['description']}\n"
        
        return report
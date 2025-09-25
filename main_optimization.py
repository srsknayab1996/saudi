#!/usr/bin/env python3
"""
Main Execution Script for NCA-ECC Workforce Optimization
========================================================

Complete Python implementation demonstrating workforce optimization using
PuLP, SciPy, NumPy, and Pandas for Lucky's cybersecurity project.

Author: Lucky
Version: 1.0
Usage: python main_optimization.py
"""

import pandas as pd
import numpy as np
from workforce_optimizer import WorkforceOptimizer
from gap_analyzer import GapAnalyzer
import matplotlib.pyplot as plt
import seaborn as sns
from datetime import datetime
import os

def main():
    """Main execution function for workforce optimization analysis."""
    print("🚀 NCA-ECC Workforce Optimization System")
    print("=" * 50)
    print(f"📅 Analysis Date: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"👤 Author: Lucky")
    print(f"🎯 Objective: Cost-optimized compliance with minimal resource allocation")
    print()
    
    try:
        # Initialize the optimization system
        print("1️⃣ Initializing Workforce Optimizer...")
        optimizer = WorkforceOptimizer()
        
        # Initialize gap analyzer
        print("2️⃣ Initializing Gap Analyzer...")
        gap_analyzer = GapAnalyzer(optimizer)
        
        print("\n" + "="*50)
        print("📊 BASELINE ANALYSIS")
        print("="*50)
        
        # Display baseline information
        print("\n📋 NCA-ECC Controls Summary:")
        print(optimizer.nca_controls[['id', 'name', 'priority', 'category']].to_string(index=False))
        
        print("\n👥 SCyWF Roles Summary:")
        roles_summary = optimizer.scywf_roles[['id', 'name', 'level', 'annual_cost']].copy()
        roles_summary_df = pd.DataFrame(roles_summary)
        roles_summary_df['annual_cost'] = roles_summary_df['annual_cost'].apply(lambda x: f"${x:,}")
        print(roles_summary.to_string(index=False))
        
        # Calculate baseline metrics
        total_cost_all_roles = optimizer.scywf_roles['annual_cost'].sum()
        baseline_coverage = len(set().union(*optimizer.scywf_roles['controls'])) / len(optimizer.nca_controls) * 100
        
        print(f"\n📈 Baseline Metrics:")
        print(f"   Total Workforce Cost: ${total_cost_all_roles:,}")
        print(f"   Maximum Possible Coverage: {baseline_coverage:.1f}%")
        print(f"   Average Role Cost: ${total_cost_all_roles/len(optimizer.scywf_roles):,.0f}")
        
        print("\n" + "="*50)
        print("🔧 OPTIMIZATION ANALYSIS")
        print("="*50)
        
        # Define optimization scenarios
        scenarios = [
            {"name": "Conservative", "budget": 800000, "min_coverage": 90},
            {"name": "Standard", "budget": 1200000, "min_coverage": 95},
            {"name": "Comprehensive", "budget": 1500000, "min_coverage": 100}
        ]
        
        optimization_results = {}
        
        for scenario in scenarios:
            print(f"\n🎯 Running {scenario['name']} Scenario:")
            print(f"   Budget: ${scenario['budget']:,}")
            print(f"   Minimum Coverage: {scenario['min_coverage']}%")
            
            # Run different optimization methods
            weights = {'cost': 0.3, 'coverage': 0.5, 'efficiency': 0.2}
            
            # PuLP Linear Programming
            pulp_result = optimizer.optimize_workforce_pulp(
                budget=scenario['budget'], 
                min_coverage=scenario['min_coverage']/100, 
                weights=weights
            )
            
            # SciPy Differential Evolution
            scipy_result = optimizer.optimize_workforce_scipy(
                budget=scenario['budget'], 
                min_coverage=scenario['min_coverage']/100, 
                weights=weights,
                method='differential_evolution'
            )
            
            # Greedy Algorithm
            greedy_result = optimizer.optimize_workforce_greedy(
                budget=scenario['budget'], 
                min_coverage=scenario['min_coverage']/100, 
                weights=weights
            )
            
            # Store results
            optimization_results[scenario['name']] = {
                'pulp': pulp_result,
                'scipy': scipy_result,
                'greedy': greedy_result
            }
            
            # Display best result
            best_result = None
            best_method = None
            best_score = -1
            
            for method, result in optimization_results[scenario['name']].items():
                if result['status'] in ['optimal', 'good'] and result.get('objective_value', 0) > best_score:
                    best_result = result
                    best_method = method
                    best_score = result.get('objective_value', 0)
            
            if best_result and best_method:
                print(f"   🏆 Best Method: {best_method.upper()}")
                print(f"   💰 Optimized Cost: ${best_result['total_cost']:,}")
                print(f"   📊 Coverage Achieved: {best_result['coverage_percentage']:.1f}%")
                print(f"   ⚡ Efficiency Score: {best_result['efficiency_score']:.2f}")
                print(f"   👥 Roles Selected: {best_result['role_count']}")
                
                # Show cost savings
                savings = total_cost_all_roles - best_result['total_cost']
                savings_percentage = (savings / total_cost_all_roles) * 100
                print(f"   💸 Cost Savings: ${savings:,} ({savings_percentage:.1f}%)")
                
                print(f"   📝 Selected Roles:")
                for role in best_result['selected_roles']:
                    print(f"      • {role['name']} - ${role['annual_cost']:,}")
            else:
                print("   ❌ No feasible solution found for this scenario")
        
        print("\n" + "="*50)
        print("🔍 GAP ANALYSIS")
        print("="*50)
        
        # Perform comprehensive gap analysis
        gap_analysis = gap_analyzer.perform_comprehensive_gap_analysis()
        
        print("\n📊 Coverage Analysis:")
        coverage_data = gap_analysis['coverage_gaps']
        print(f"   Total Controls: {coverage_data['total_controls']}")
        print(f"   Covered Controls: {coverage_data['covered_controls']}")
        print(f"   Coverage Percentage: {coverage_data['coverage_percentage']:.1f}%")
        
        if coverage_data['uncovered_controls']:
            print(f"   ❌ Uncovered Controls: {', '.join(coverage_data['uncovered_controls'])}")
        else:
            print("   ✅ All controls have coverage")
        
        print("\n⚠️ Single Points of Failure:")
        spofs = gap_analysis['single_points_of_failure']
        if spofs:
            for spof in spofs:
                print(f"   • {spof['control_id']} ({spof['priority']}) → {spof['dependent_role']}")
        else:
            print("   ✅ No single points of failure identified")
        
        print("\n💡 Recommendations:")
        for rec in gap_analysis['recommendations']:
            print(f"   {rec['priority'].upper()}: {rec['title']}")
            print(f"      {rec['description']}")
        
        print("\n" + "="*50)
        print("📈 COMPARATIVE ANALYSIS")
        print("="*50)
        
        # Create comparison table
        comparison_data = []
        comparison_df = None
        
        for scenario_name, methods in optimization_results.items():
            for method_name, result in methods.items():
                if result['status'] in ['optimal', 'good']:
                    comparison_data.append({
                        'Scenario': scenario_name,
                        'Method': method_name.upper(),
                        'Cost': f"${result['total_cost']:,}",
                        'Coverage': f"{result['coverage_percentage']:.1f}%",
                        'Efficiency': f"{result['efficiency_score']:.2f}",
                        'Roles': result['role_count'],
                        'Status': result['status']
                    })
        
        if comparison_data:
            comparison_df = pd.DataFrame(comparison_data)
            print("\n📋 Method Comparison:")
            print(comparison_df.to_string(index=False))
        
        print("\n" + "="*50)
        print("🎨 GENERATING VISUALIZATIONS")
        print("="*50)
        
        # Create visualizations
        gap_analyzer.create_visualizations(save_path='workforce_optimization_analysis.png')
        
        print("\n" + "="*50)
        print("📄 GENERATING REPORTS")
        print("="*50)
        
        # Generate detailed report
        report = gap_analyzer.generate_report()
        
        # Save report to file
        with open('nca_ecc_gap_analysis_report.txt', 'w', encoding='utf-8') as f:
            f.write(report)
        
        print("📁 Reports generated:")
        print("   • nca_ecc_gap_analysis_report.txt")
        print("   • workforce_optimization_analysis.png")
        
        # Create Excel summary
        create_excel_summary(optimization_results, gap_analysis, comparison_df if comparison_data else None)
        
        print("\n" + "="*50)
        print("✅ ANALYSIS COMPLETE")
        print("="*50)
        
        print(f"\n🎯 KEY FINDINGS:")
        
        # Find best overall result
        best_overall = None
        best_savings = 0
        
        for scenario_name, methods in optimization_results.items():
            for method_name, result in methods.items():
                if result['status'] in ['optimal', 'good']:
                    savings = total_cost_all_roles - result['total_cost']
                    if savings > best_savings:
                        best_savings = savings
                        best_overall = (scenario_name, method_name, result)
        
        if best_overall:
            scenario, method, result = best_overall
            savings_pct = (best_savings / total_cost_all_roles) * 100
            
            print(f"   🏆 Best Result: {scenario} scenario using {method.upper()}")
            print(f"   💰 Cost Reduction: ${best_savings:,} ({savings_pct:.1f}%)")
            print(f"   📊 Coverage: {result['coverage_percentage']:.1f}%")
            print(f"   👥 Optimal Team Size: {result['role_count']} roles")
            print(f"   📈 ROI: {(best_savings / 50000 * 100):.0f}% (assuming $50K implementation cost)")
        
        print(f"\n📊 Coverage Insights:")
        print(f"   • {coverage_data['covered_controls']}/{coverage_data['total_controls']} controls covered")
        print(f"   • {len(spofs)} single points of failure identified")
        print(f"   • {len(gap_analysis['recommendations'])} recommendations generated")
        
        print(f"\n🎯 Next Steps:")
        print(f"   1. Review optimization recommendations")
        print(f"   2. Validate role assignments with stakeholders")
        print(f"   3. Implement phased workforce changes")
        print(f"   4. Monitor compliance metrics")
        print(f"   5. Schedule regular optimization reviews")
        
    except Exception as e:
        print(f"❌ Error during analysis: {str(e)}")
        import traceback
        traceback.print_exc()

def create_excel_summary(optimization_results, gap_analysis, comparison_df):
    """Create Excel summary of all analysis results."""
    try:
        with pd.ExcelWriter('workforce_optimization_summary.xlsx', engine='openpyxl') as writer:
            
            # Results comparison
            if comparison_df is not None:
                comparison_df.to_excel(writer, sheet_name='Optimization_Results', index=False)
            
            # Gap analysis
            if gap_analysis['coverage_gaps']['coverage_dataframe'] is not None:
                gap_analysis['coverage_gaps']['coverage_dataframe'].to_excel(
                    writer, sheet_name='Coverage_Analysis', index=False
                )
            
            # Cost efficiency
            if gap_analysis['cost_gaps']['role_cost_efficiency'] is not None:
                gap_analysis['cost_gaps']['role_cost_efficiency'].to_excel(
                    writer, sheet_name='Cost_Efficiency', index=False
                )
            
            print("   • workforce_optimization_summary.xlsx")
            
    except Exception as e:
        print(f"   ⚠️ Could not create Excel file: {str(e)}")

if __name__ == "__main__":
    # Set up environment
    plt.style.use('seaborn-v0_8')
    sns.set_palette("husl")
    
    # Suppress warnings for cleaner output
    import warnings
    warnings.filterwarnings('ignore')
    
    # Run main analysis
    main()
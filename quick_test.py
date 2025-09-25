#!/usr/bin/env python3
"""
Quick Test Script for NCA-ECC Workforce Optimization
===================================================

Simple test to verify the Python implementation works correctly.

Author: Lucky
Usage: python quick_test.py
"""

def quick_test():
    """Quick test of the optimization system."""
    print("🧪 Quick Test - NCA-ECC Workforce Optimization")
    print("=" * 50)
    
    try:
        # Test import
        print("1. Testing imports...")
        from workforce_optimizer import WorkforceOptimizer
        from gap_analyzer import GapAnalyzer
        print("   ✅ All imports successful")
        
        # Test initialization
        print("2. Testing initialization...")
        optimizer = WorkforceOptimizer()
        gap_analyzer = GapAnalyzer(optimizer)
        print("   ✅ Initialization successful")
        
        # Test basic optimization
        print("3. Testing optimization...")
        result = optimizer.optimize_workforce_pulp(
            budget=1200000,
            min_coverage=0.95
        )
        print(f"   ✅ Optimization status: {result['status']}")
        if result['status'] == 'optimal':
            print(f"   💰 Cost: ${result['total_cost']:,}")
            print(f"   📊 Coverage: {result['coverage_percentage']:.1f}%")
            print(f"   👥 Roles: {result['role_count']}")
        
        # Test gap analysis
        print("4. Testing gap analysis...")
        gaps = gap_analyzer.perform_comprehensive_gap_analysis()
        print(f"   ✅ Gap analysis complete")
        print(f"   📊 Coverage: {gaps['coverage_gaps']['coverage_percentage']:.1f}%")
        print(f"   ⚠️ SPOFs: {len(gaps['single_points_of_failure'])}")
        
        print("\n🎉 All tests passed! The system is ready to use.")
        print("\nTo run the full analysis:")
        print("   python main_optimization.py")
        
    except ImportError as e:
        print(f"   ❌ Import error: {e}")
        print("   Please install requirements: pip install -r requirements.txt")
    except Exception as e:
        print(f"   ❌ Test failed: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    quick_test()
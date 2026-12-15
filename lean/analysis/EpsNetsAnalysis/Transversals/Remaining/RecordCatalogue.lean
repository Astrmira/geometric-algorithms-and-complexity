module

public import EpsNetsAnalysis.Transversals.Remaining.RecordFirst
public import EpsNetsAnalysis.Transversals.Remaining.RecordSecond
public import EpsNetsAnalysis.Transversals.Remaining.RecordLarge

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

theorem catalogue (z : Bool) (k : ℕ) (lo : 6 ≤ k) (hi : k ≤ 12) :
    ∃ p : Plan, p.final = z ∧ p.K = k ∧ p.m ≤ 13 ∧ p.checked (2^2048) = true := by
  have v : k=6 ∨ k=7 ∨ k=8 ∨ k=9 ∨ k=10 ∨ k=11 ∨ k=12 := by omega
  cases z <;> rcases v with rfl|rfl|rfl|rfl|rfl|rfl|rfl
  · exact ⟨first6,rfl,rfl,by decide,first6_checked⟩
  · exact ⟨first7,rfl,rfl,by decide,first7_checked⟩
  · exact ⟨first8,rfl,rfl,by decide,first8_checked⟩
  · exact ⟨first9,rfl,rfl,by decide,first9_checked⟩
  · exact ⟨first10,rfl,rfl,by decide,first10_checked⟩
  · exact ⟨first11,rfl,rfl,by decide,first11_checked⟩
  · exact ⟨first12,rfl,rfl,by decide,first12_checked⟩
  · exact ⟨second6,rfl,rfl,by decide,second6_checked⟩
  · exact ⟨second7,rfl,rfl,by decide,second7_checked⟩
  · exact ⟨second8,rfl,rfl,by decide,second8_checked⟩
  · exact ⟨second9,rfl,rfl,by decide,second9_checked⟩
  · exact ⟨second10,rfl,rfl,by decide,second10_checked⟩
  · exact ⟨second11,rfl,rfl,by decide,second11_checked⟩
  · exact ⟨second12,rfl,rfl,by decide,second12_checked⟩

theorem certified_grids (z : Bool) (k : ℕ) (lo : 6 ≤ k) (hi : k ≤ 12) :
    ∃ p : Plan, p.final = z ∧ p.K = k ∧ p.legal = true ∧
      Grid p.n p.d p.polynomial p.bound ∧ p.bound < 0 := by
  obtain ⟨p,a,b,_,h⟩ := catalogue z k lo hi
  exact ⟨p,a,b,Plan.read h⟩

theorem all_coefficients (z : Bool) (k : ℕ) (lo : 6 ≤ k) (hi : k ≤ 12) :
    ∃ p : Plan, p.final = z ∧ p.K = k ∧ p.legal = true ∧
      ∀ x : ℝ, 0 ≤ x → x ≤ 1/2 → p.polynomial x ≤ p.bound ∧ p.bound < 0 := by
  obtain ⟨p,a,b,h,g,u⟩ := certified_grids z k lo hi
  exact ⟨p,a,b,h,fun x l r => ⟨interval g l r,u⟩⟩

end
end EpsNets3D.Transversals.Records

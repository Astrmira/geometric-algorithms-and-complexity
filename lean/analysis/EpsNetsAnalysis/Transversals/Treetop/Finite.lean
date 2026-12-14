module

public import EpsNetsAnalysis.Transversals.Treetop.Radius

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}


def powerBound := 200000*8006

/-- 在给定规模 n 上直接控制独立数。允许使用不完整的最后一个副本。 -/
theorem prescribed (h : Size k m n) :
    ∃ P : Fin n → Pt, Function.Injective P ∧ General P ∧
      Mesh.IntegralBound P ((n:ℝ)^powerBound) ∧
      ∀ s, Avoid P s → k^2*m*s.card ≤ (m+k^2)*(k+1)*n := by
  obtain ⟨f⟩ := h.copy_code
  have u := h.forest
  have y : 4 ≤ Fintype.card (Sites k m (reps k m n)) := by
    rw [card_sites]
    exact h.nbig.trans h.lower
  obtain ⟨P,hi,hg,b,z⟩ := manufacture rfl h.stage f u y h.room
  obtain ⟨Q,qi,qg,x,l⟩ := select_sites P hi hg b z h.lower
  have e : (highScale n h.nbig).hi 8006 = (n:ℝ)^powerBound :=
    (pow_mul _ _ _).symm
  rw [e] at x
  refine ⟨Q,qi,qg,x,?_⟩
  intro s g
  have v := Nat.mul_le_mul_left k (l s g)
  have a : k*(reps k m n*block k m) ≤ (k+1)*n := by
    apply le_trans (Nat.mul_le_mul_left k Size.upper)
    rw [mul_add,add_mul,one_mul]
    exact Nat.add_le_add_left h.fits _
  calc
    _ = k*(k*m*s.card) := by ring
    _ ≤ _ := v
    _ = (m+k^2)*(k*(reps k m n*block k m)) := by ring
    _ ≤ (m+k^2)*((k+1)*n) := Nat.mul_le_mul_left _ a
    _ = _ := by ring

def threshold (l k : ℕ) := k * block k (k^2*l)

theorem finite_bound {l : ℕ} (h : 4 ≤ k) (p : 1 ≤ l) (e : threshold l k ≤ n) :
    ∃ P : Fin n → Pt, Function.Injective P ∧ General P ∧
      Mesh.IntegralBound P ((n:ℝ)^powerBound) ∧
      ∀ s, Avoid P s → k^2*l*s.card ≤ (l+1)*(k+1)*n := by
  have w : Size k (k^2*l) n := ⟨h,Nat.le_mul_of_pos_right _ p,e⟩
  obtain ⟨P,hi,hg,b,v⟩ := prescribed w
  refine ⟨P,hi,hg,b,fun s g => ?_⟩
  apply Nat.le_of_mul_le_mul_left _ (show 0 < k^2 by positivity)
  convert v s g using 1 <;> ring

theorem threshold_pos {l : ℕ} (h : 1 ≤ k) (p : 1 ≤ l) : k ≤ threshold l k := by
  unfold threshold block
  exact Nat.le_mul_of_pos_right _ (by positivity)

theorem between {l K : ℕ} (p : 1 ≤ l) (q : 4 ≤ K) (z : threshold l K ≤ n) :
    ∃ k, K ≤ k ∧ threshold l k ≤ n ∧ n < threshold l (k+1) := by
  have c : K ≤ n := (threshold_pos (by omega) p).trans z
  have ex : ∃ j, K ≤ j ∧ n < threshold l j :=
    ⟨n+1,by omega,lt_of_lt_of_le (Nat.lt_succ_self n) (threshold_pos (by omega) p)⟩
  obtain ⟨a,b⟩ := Nat.find_spec ex
  have h : K < Nat.find ex := lt_of_le_of_ne a (by intro e; rw [← e] at b;omega)
  refine ⟨Nat.find ex-1,by omega,?_,by rwa [Nat.sub_add_cancel (by omega)]⟩
  by_contra! f
  exact Nat.find_min ex (show Nat.find ex-1 < Nat.find ex by omega) ⟨by omega,f⟩

end Levels

end
end EpsNets3D.Transversals.Treetop

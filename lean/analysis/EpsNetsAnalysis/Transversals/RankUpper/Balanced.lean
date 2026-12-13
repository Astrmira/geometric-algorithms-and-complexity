module

public import EpsNetsAnalysis.Transversals.RankUpper.Wave

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset


open Polynomial
variable {P Q : Polynomial ℝ} {x y z u M : ℝ}
  {a d j k l h n m t w D K : ℕ}

theorem next_four (h : 0 < k) : ∃ t : ℕ,k ≤ 4^t ∧ 4^t ≤ 4*k := by
  have b : ∀ i : ℕ,i+1 ≤ 4^i := by
    intro i
    induction i with
    | zero => simp
    | succ i ih => rw [pow_succ];omega
  have e : ∃ t : ℕ,k ≤ 4^t := ⟨k,by have := b k;omega⟩
  refine ⟨_,Nat.find_spec e,?_⟩
  by_cases v : Nat.find e=0
  · rw [v];simp;omega
  have u := Nat.find_min e (Nat.sub_lt (Nat.pos_of_ne_zero v) (by decide : 0 < 1))
  rw [←Nat.sub_add_cancel (show 1 ≤ Nat.find e by omega),pow_succ]
  omega

theorem rounded (p : 0 < n) (v : 0 < K) (l : K ≤ 4*n) :
    ∃ D : ℕ,0 < D ∧ n ≤ D^2*K ∧ D^2*K ≤ 4*n := by
  have e : ∃ D : ℕ,n ≤ D^2*K := ⟨n,by
    apply le_trans _ (Nat.le_mul_of_pos_right _ v)
    nlinarith⟩
  let D := Nat.find e
  have a : n ≤ D^2*K := Nat.find_spec e
  have h : 0 < D := by by_contra! u;rw [Nat.eq_zero_of_le_zero u] at a;simp at a;omega
  refine ⟨D,h,a,?_⟩
  by_cases g : D=1
  · simpa [g] using l
  have m : (D-1)^2*K < n := lt_of_not_ge (Nat.find_min e (show D-1 < D by omega))
  have u := Nat.mul_le_mul_right K (Nat.pow_le_pow_left (show D ≤ 2*(D-1) by omega) 2)
  rw [mul_pow,mul_assoc] at u
  omega

theorem balanced (g : 0 < k) (h : k ≤ n) :
    ∃ t D : ℕ,0 < D ∧ k ≤ 4^t ∧ n ≤ D^2*4^t ∧ (D*4^t)^2 ≤ 16*n*k := by
  obtain ⟨t,l,h1⟩ := next_four g
  obtain ⟨D,a,b,c⟩ := rounded (g.trans_le h) (by positivity : 0 < 4^t) (by omega)
  refine ⟨t,D,a,l,b,?_⟩
  convert Nat.mul_le_mul c h1 using 1 <;> ring

end
end EpsNets3D.Transversals.Rank

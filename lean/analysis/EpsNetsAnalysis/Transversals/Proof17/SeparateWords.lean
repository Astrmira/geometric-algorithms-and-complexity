module

public import EpsNetsAnalysis.Transversals.Proof17.SquareFree

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MvPolynomial
variable {A I : Type} {d : ℕ}

theorem isolate (u : (I → A) → Polys I A) (w : I → A)
    (S : Finset I) (F : Finset (I → A)) (h : w ∈ F)
    (p : ∀ f ∈ F, ∀ i ∉ S, f i = w i)
    (z : ∑ f ∈ F, word S f * (u f)^2 = 0) : u w = 0 := by
  induction S using Finset.induction_on generalizing F with
  | empty =>
    have t : F = {w} := eq_singleton_iff_nonempty_unique_mem.mpr
      ⟨⟨w,h⟩,fun f m => funext fun i => p f m i (notMem_empty _)⟩
    rw [t,sum_singleton] at z
    simpa [word] using z
  | @insert i S m ih =>
    have b := congrArg (pderiv (R:=ZMod 2) (i,some (w i))) z
    rw [map_sum,map_zero] at b
    simp_rw [fun f => peel_row S f (u f) i (w i) m] at b
    refine ih (F.filter fun f => f i = w i) (mem_filter.mpr ⟨h,rfl⟩) ?_ ?_
    · intro f u j s
      obtain ⟨l,v⟩ := mem_filter.mp u
      by_cases n : j = i
      · rw [n,v]
      exact p f l j (by simp [n,s])
    rw [sum_filter]
    exact b

variable [Fintype I] [Fintype A] [DecidableEq I]

def entry (i : I) (x : Option A) : Frac I A :=
  algebraMap (Polys I A) (Frac I A) (X (i,x))

/-- 清分母后按每行的指定变量求偏导。平方项的偏导恒为零，因而每次只留下一种选择。 -/
theorem independent_words (c : (I → A) → Frac I A)
    (h : ∑ f, (∏ i, entry i (some (f i))) * (c f)^2 = 0) :
    ∀ w, c w = 0 := by
  let g := algebraMap (Polys I A) (Frac I A)
  obtain ⟨b,q⟩ := IsLocalization.exist_integer_multiples_of_finite
    (nonZeroDivisors (Polys I A)) c
  have r (f) : ∃ y, g y = g b.val * c f := by
    obtain ⟨u,e⟩ := q f
    exact ⟨u,e.trans (Algebra.smul_def _ _)⟩
  choose u e using r
  have z : (∑ f, word univ f * (u f)^2) = 0 := by
    apply IsFractionRing.injective (Polys I A) (Frac I A)
    rw [map_zero,map_sum]
    refine Eq.trans (b:=(g b.val)^2 * ∑ f, (∏ i, entry i (some (f i))) * (c f)^2)
      ?_ (by rw [h,mul_zero])
    rw [mul_sum]
    refine sum_congr rfl fun f _ => ?_
    change g _ = _
    rw [map_mul,map_pow,e,word,map_prod,mul_pow,mul_left_comm]
    rfl
  intro w
  have t := isolate u w univ univ (mem_univ _) (fun f _ i n => (n (mem_univ i)).elim) z
  have v : g b.val ≠ 0 := mt IsFractionRing.to_map_eq_zero_iff.mp (nonZeroDivisors.ne_zero b.property)
  exact (mul_eq_zero.mp ((e w).symm.trans (t ▸ map_zero g))).resolve_left v

end
end EpsNets3D.Transversals.Records.Stair

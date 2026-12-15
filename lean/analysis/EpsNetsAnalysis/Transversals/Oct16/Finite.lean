module

public import EpsNetsAnalysis.Transversals.Oct16.Integral
public import EpsNetsAnalysis.Transversals.Polar16.Volume

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

variable {R : ℝ}

open Dyadic16
variable {D V U F : ℝ} {p : 1 ≤ k}

open Tower Shared Polar16

theorem extract [Fintype I] [Fintype A] {x y H : ℝ} (L : Ledger I x y)
    (P : Encoded L.earns L.allows A H) (v : 0 ≤ H) :
    ∃ X : I → Space (Fintype.card A),Function.Injective X ∧ Valid X ∧ short X H ∧
      lp (Eucl X) ≤ x ∧ y ≤ opt (Eucl X) := by
  let e := (Fintype.equivFin A).toEmbedding
  let X := Fusion16.place e ∘ P.position
  have c (i j) : Eucl X i j ↔ 0 < margin (P.position i) (P.position j) := by
    simp only [Eucl,edge,X,Function.comp_apply,place_inner,place_sq,gt_iff_lt,margin,sub_pos]
  have g (i j) (s : L.earns i j) := (c i j).mpr (zero_lt_one.trans_le (P.proof.accepted i j s))
  have u : Solvable (Eucl X) := by
    intro j
    obtain ⟨i,z⟩ := L.fractional.solvable j
    exact ⟨i,g _ _ z⟩
  refine ⟨X,(place_injective e).comp P.injective,?_,short_place e _ v ?_,?_,?_⟩
  · intro j h
    obtain ⟨i,a⟩ := u j
    rw [Eucl,edge_iff,h,dist_self] at a
    exact (not_lt.mpr dist_nonneg) a
  · intro i j
    obtain ⟨z,m⟩ := P.integral i j
    exact ⟨z,m,P.bounded _ _⟩
  · refine le_trans (total_le L.fractional.lo ?_) L.mass.le
    intro j
    apply (L.fractional.hit j).trans
    apply sum_le_sum_of_subset_of_nonneg _ (fun i _ _ => L.fractional.lo i)
    intro i hi
    exact mem_filter.mpr ⟨mem_univ _,g i j (mem_filter.mp hi).2⟩
  obtain ⟨S,h,q⟩ := u.attains
  rw [←q]
  apply L.integral
  intro j
  obtain ⟨i,m,z⟩ := h j
  refine ⟨i,m,?_⟩
  by_contra n
  linarith only [(c _ _).mp z,P.proof.rejected _ _ n]

/-- 八方向构造的有限结论。点数仅计非源站点。 -/
theorem finite (g : 1 ≤ b) (p : 1 ≤ k) (c : 8*(2:ℝ)^k*b*k ≤ base^b) :
    Fintype.card (Site b p) ≤ 2*b*(k+1)*2^k+2^(k-1)*(8*2^k)^b ∧
    ∃ X : Site b p → Space (2*b+3),Function.Injective X ∧ Valid X ∧
      short X (((b:ℝ)*8^k)^80) ∧ lp (Eucl X) ≤ 8*2^k ∧
      (b:ℝ)*(k+1)*2^k ≤ opt (Eucl X) := by
  have v : 0 ≤ (big b k)^80 := by positivity
  have q := extract (turnstile p g c) (encoded g p) v
  rw [dimension] at q
  obtain ⟨X,i,a,l,r,s⟩ := q
  exact ⟨limit_size b p,X,i,a,l,r.trans (labels_only p g),s⟩

/-- 允许增加任意多个等模源点，同一组整数站点同时见证三种预算。 -/
theorem graphs (g : 1 ≤ b) (p : 1 ≤ k) (c : 8*(2:ℝ)^k*b*k ≤ base^b)
    (d₀ : 2*b+6 ≤ d) (nn : 1 < n)
    (room : ((2*b*(k+1)*2^k+2^(k-1)*(8*2^k)^b:ℕ):ℝ)*(3^(2*b+6)+1) < n) :
    Example d n (8*2^k+28) ((b:ℝ)*(k+1)*2^k/(8*2^k+28)) (6*n*(((b:ℝ)*8^k)^80)) := by
  have y : Fintype.card (Axis b)+3=2*b+6 := by rw [dimension]
  have t : lp (narrow (b:=b) p)+fee ≤ 8*2^k+28 := by
    unfold fee
    linarith only [labels_only p g,volume_kappa 3]
  refine hardness (turnstile p g c) (encoded g p)
    (one_le_pow₀ (show 1 ≤ big b k by linarith [big_enough g p])) nn (y.le.trans d₀) ?_ t (by positivity) ?_
  · rw [y]
    exact lt_of_le_of_lt (mul_le_mul (Nat.cast_le.mpr (limit_size b p))
      (add_le_add_left (volume_kappa _) _) (by unfold kappa;positivity) (by positivity)) room
  exact (mul_le_mul_of_nonneg_left t (by positivity : 0 ≤ (b:ℝ)*(k+1)*2^k/(8*2^k+28))).trans_eq
    (div_mul_cancel₀ _ (by positivity))

end
end EpsNets3D.Transversals.Oct16

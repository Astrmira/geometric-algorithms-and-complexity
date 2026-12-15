module

public import EpsNetsAnalysis.Transversals.Remaining.GapSquare

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {I : Type} {X : I → Point d} {f : I → Cube d h}
  {S : Finset I} {j : Level h}

def Seed (f : I → Cube d h) (S : Finset I) := ∀ i, ∃ y ∈ S, f y = f i

theorem seed_exists (f : I → Cube d h) :
    ∃ S : Finset I, Seed f S ∧ S.card ≤ Fintype.card (Cube d h) := by
  let Z : Finset (Cube d h) := univ.filter fun w => ∃ i, f i = w
  have exists_at (w : Z) : ∃ i, f i = w.val := (mem_filter.mp w.property).2
  choose pick eq using exists_at
  refine ⟨univ.image pick,?_,card_image_le.trans ?_⟩
  · intro i
    let w : Z := ⟨f i,mem_filter.mpr ⟨mem_univ _,i,rfl⟩⟩
    exact ⟨pick w,mem_image_of_mem _ (mem_univ w),eq w⟩
  · rw [card_univ,Fintype.card_coe]; exact card_le_univ _

abbrev Face (d : ℕ) := Fin d × Bool

def exposed (X : I → Point d) (f : I → Cube d h) (S : Finset I) (j : Level h)
    (w : Cube d h) (u : Face d) :=
  ∃ x : I, f x = w ∧ ∃ c : Point d, ∃ M : ℝ, (2:ℝ)^j.val ≤ M ∧
    along u.2 (c u.1-X x u.1) = M ∧
    (∀ i, |c i-X x i| ≤ M) ∧ (∀ y ∈ S, sqdist (X x) c < sqdist (X y) c)

def rim (X : I → Point d) (f : I → Cube d h) (S : Finset I) (z : Box d h) :=
  univ.filter fun w => parent z.1 w = z.2 ∧ (z.1.val = 0 ∨ ∃ u, exposed X f S z.1 w u)

theorem apart_rim : Apart (rim X f S) := by
  intro l a b ne
  rw [disjoint_left]
  exact fun _ i y => ne ((mem_filter.mp i).2.1.symm.trans (mem_filter.mp y).2.1)

theorem exposed_of_miss (D : 1 ≤ d) (fit : ∀ i, Inside (f i) (X i)) (seed : Seed f S)
    {x : I} {c : Point d} {ρ : ℝ} (in_test : sqdist (X x) c ≤ ρ)
    (large : 4*(d:ℝ)*((2:ℝ)^j.val)^2 < ρ)
    (miss : ∀ y ∈ S, ρ < sqdist (X y) c) :
    ∃ u, exposed X f S j (f x) u := by
  let m := fun i => |c i-X x i|
  have ne : (univ : Finset (Fin d)).Nonempty := ⟨⟨0,D⟩,mem_univ _⟩
  obtain ⟨k,_,p⟩ := exists_max_image _ m ne
  have big : (2:ℝ)^j.val ≤ m k := by
    by_contra! a
    obtain ⟨y,b,e⟩ := seed x
    have small := low_radius (c:=c) (one_le_pow₀ (by norm_num : (1:ℝ) ≤ 2) (n:=j.val))
      (fun i => near_point (fit y) (fit x) (congrFun e i)) (fun i => (p _ (mem_univ i)).trans a.le)
    exact (miss _ b).not_ge (small.trans large.le)
  have choose : ∃ b, along b (c k-X x k) = m k := by
    rcases le_total 0 (c k-X x k) with b|b
    · exact ⟨true,(abs_of_nonneg b).symm⟩
    · exact ⟨false,(abs_of_nonpos b).symm⟩
  obtain ⟨b,u⟩ := choose
  exact ⟨(k,b),x,rfl,c,m k,big,u,fun i => p _ (mem_univ i),fun y h => in_test.trans_lt (miss y h)⟩

theorem forbidden_step (fit : ∀ i, Inside (f i) (X i)) (seed : Seed f S)
    {w w' : Cube d h} {u : Face d} (a : exposed X f S j w u) (b : exposed X f S j w' u)
    (e : parent j w = parent j w') (trans : ∀ k, k ≠ u.1 → w k = w' k)
    (far : if u.2 then (w u.1).val+4*d+1 ≤ (w' u.1).val
      else (w' u.1).val+4*d+1 ≤ (w u.1).val) : False := by
  obtain ⟨x,rfl,c,M,m,k,p,r⟩ := a
  obtain ⟨t,rfl,_⟩ := b
  obtain ⟨y,l,eq⟩ := seed t
  rw [← eq] at e trans far
  have step : 4*(d:ℝ) ≤ along u.2 (X y u.1-X x u.1) := by
    unfold along
    split at far <;> simp only [*,↓reduceIte]
    · exact far_point (fit x) (fit y) far
    · rw [neg_sub]; exact far_point (fit y) (fit x) far
  have large := (one_le_pow₀ (by norm_num : (1:ℝ) ≤ 2) (n:=j.val)).trans m
  exact (column_drop large k p step ((near_parent (fit x) (fit y) e _).trans m)
    (fun i h => near_point (fit x) (fit y) (trans i h))).not_ge (r _ l).le

end
end EpsNets3D.Transversals.GridEntropy

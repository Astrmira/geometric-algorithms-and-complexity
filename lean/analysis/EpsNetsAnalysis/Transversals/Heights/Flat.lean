module

public import EpsNetsAnalysis.Transversals.Heights.Marker

@[expose] public section

namespace EpsNets3D.Transversals.Heights
noncomputable section
open scoped Classical
open Finset

variable {E : Type} [AddCommGroup E] [Module ℝ E] [FiniteDimensional ℝ E]

def AffineRich (v : Row → E) : Prop :=
  ∀ S, Rare S → ∃ (f : E →ₗ[ℝ] ℝ) (r : ℝ), Signs S (fun i => f (v i)+r)

theorem flat {v : Row → E} (d : Module.finrank ℝ E ≤ 4)
    {g : E →ₗ[ℝ] ℝ} (n : g ≠ 0) {b : ℝ} (z : ∀ i, g (v i) = b)
    (h : AffineRich v) : False := by
  let o := v (false,0)
  have ho : g o = b := z _
  let x (i : Row) : LinearMap.ker g :=
    ⟨v i - o,LinearMap.mem_ker.mpr (by rw [map_sub,z i,ho,sub_self])⟩
  let w (i : Row) : LinearMap.ker g × ℝ := (x i, 1)
  apply rank_obstruction (v:=w)
  · intro S m
    obtain ⟨f,r,t⟩ := h S m
    let p := (f.comp (LinearMap.ker g).subtype).coprod
      ((f o + r) • (LinearMap.id : ℝ →ₗ[ℝ] ℝ))
    refine ⟨p,?_⟩
    have e : (fun i => p (w i)) = (fun i => f (v i)+r) := by
      funext i
      change f (v i - o) + (f o+r)*1 = f (v i)+r
      rw [map_sub]
      ring
    rw [e]
    exact t
  have t := rank_ker n
  rw [Module.finrank_prod,Module.finrank_self]
  omega

theorem inside {a b : ℝ} (p : 0 < a) (q : 0 < b) {x : ℝ}
    (h : 0 ≤ x) (j : x ≤ 1) : 0 < (1-x)*a+x*b := by
  rcases h.eq_or_lt with rfl|v
  · simpa using p
  exact add_pos_of_nonneg_of_pos (mul_nonneg (sub_nonneg.mpr j) p.le) (mul_pos v q)

omit [FiniteDimensional ℝ E] in
theorem interpolate {u v : Row → E} {S : Row → Prop} {f : E →ₗ[ℝ] ℝ} {r : ℝ}
    (a : Signs S (fun i => f (u i)+r)) (b : Signs S (fun i => f (v i)+r))
    {x : Row → ℝ} (e : ∀ i, 0 ≤ x i ∧ x i ≤ 1) :
    Signs S (fun i => f ((1-x i) • u i + x i • v i)+r) := by
  intro i
  have t := e i
  simp only [map_add,map_smul,smul_eq_mul]
  constructor
  · intro l
    linarith only [inside ((a i).1 l) ((b i).1 l) t.1 t.2]
  intro l
  linarith only [inside (neg_pos.mpr ((a i).2 l)) (neg_pos.mpr ((b i).2 l)) t.1 t.2]

theorem bracket {a b c : ℝ} (l : a ≤ c) (u : c ≤ b) :
    ∃ x : ℝ, (0 ≤ x ∧ x ≤ 1) ∧ (1-x)*a+x*b = c := by
  rcases (l.trans u).eq_or_lt with rfl|lt
  · exact ⟨0,by simp,by linarith⟩
  refine ⟨(c-a)/(b-a),⟨div_nonneg (sub_nonneg.mpr l) (sub_nonneg.mpr lt.le),
    (div_le_one (sub_pos.mpr lt)).mpr (by linarith)⟩,?_⟩
  field_simp
  ring

-- 两个端点可以是同一身份的任意极值代表。
def TwoRows (u v : Row → E) : Prop :=
  ∀ S, Rare S → ∃ (f : E →ₗ[ℝ] ℝ) (r : ℝ),
    Signs S (fun i => f (u i)+r) ∧ Signs S (fun i => f (v i)+r)

theorem disjoint {u v : Row → E} (d : Module.finrank ℝ E ≤ 4)
    {g : E →ₗ[ℝ] ℝ} (n : g ≠ 0) (h : TwoRows u v) :
    ∃ i j, g (v j) < g (u i) := by
  by_contra! t
  obtain ⟨o,_,max⟩ := exists_max_image univ (fun i => g (u i)) univ_nonempty
  choose x a b using fun i => bracket (max i (mem_univ _)) (t o i)
  apply flat (v:=fun i => (1-x i) • u i+x i • v i) d n (b:=g (u o))
  · intro i
    simp only [map_add,map_smul,smul_eq_mul]
    exact b i
  intro S s
  obtain ⟨f,r,p,q⟩ := h S s
  exact ⟨f,r,interpolate p q a⟩

end
end EpsNets3D.Transversals.Heights

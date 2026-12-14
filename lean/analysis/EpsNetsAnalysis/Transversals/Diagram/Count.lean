module

public import EpsNetsAnalysis.Transversals.Diagram.Token
public import Mathlib.Data.Fintype.Sum

@[expose] public section

namespace EpsNets3D.Transversals.Diagram
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {i j k r : I} {x y z t : ℝ}

namespace Frame
variable {D : Frame I}


abbrev Label (I : Type) := I ⊕ (I × Bool)

/-- 每个源点至多一个初始标记，每个中间斜率至多占用两个端点标记。 -/
def charge (D : Frame I) (i j : I) : Label I → Prop
  | .inl v => i = v ∧ ∃ y, D.wins i j y ∧ ∀ k z, D.wins i k z → k ≠ j → y < z
  | .inr a => ∃ y, D.Token i j a.1 a.2 y

theorem has_label [Fintype I] (h : D.p i < D.p j ∧ D.edge i j) :
    ∃ a, D.charge i j a := by
  obtain ⟨y,g⟩ := wins_iff.mp h
  by_cases b : ∀ k z, D.wins i k z → k ≠ j → y < z
  · exact ⟨.inl i,rfl,y,g,b⟩
  push Not at b
  obtain ⟨k,z,w,n,t⟩ := b
  have p : z < y := t.lt_of_ne (fun e => n (one_win (e ▸ w) g))
  obtain ⟨t,c⟩ := start g w n.symm p
  obtain ⟨v,b,d⟩ := c.token
  exact ⟨.inr (v,b),t,d⟩

theorem charge_equal {a : Label I} (h : D.charge i j a) (g : D.charge k r a) :
    i = k ∧ j = r := by
  cases a with
  | inl v =>
    obtain ⟨rfl,y,c,d⟩ := h
    obtain ⟨rfl,z,b,e⟩ := g
    refine ⟨rfl,?_⟩
    by_contra p
    exact (d _ _ b (Ne.symm p)).not_ge (e _ _ c p).le
  | inr q =>
    obtain ⟨y,c⟩ := h
    obtain ⟨z,d⟩ := g
    exact c.agree d

variable [Fintype I]

def forward (D : Frame I) : Finset (I × I) :=
  univ.filter fun e => D.p e.1 < D.p e.2 ∧ D.edge e.1 e.2

theorem forward_le (D : Frame I) : D.forward.card ≤ 3 * Fintype.card I := by
  have pick : ∀ a : ↥D.forward, ∃ v, D.charge a.val.1 a.val.2 v :=
    fun a => has_label (mem_filter.mp a.property).2
  choose f hf using pick
  have hi : Function.Injective f := by
    intro a b e
    have ha := hf a
    rw [e] at ha
    have p := charge_equal ha (hf b)
    exact Subtype.ext (Prod.ext p.1 p.2)
  have h := Fintype.card_le_of_injective f hi
  rw [Fintype.card_coe] at h
  unfold Label at h
  rw [Fintype.card_sum,Fintype.card_prod,Fintype.card_bool] at h
  omega

theorem both_le (D : Frame I) :
    (univ.filter (fun e : I × I => D.edge e.1 e.2)).card ≤ 6 * Fintype.card I := by
  have sub : univ.filter (fun e : I × I => D.edge e.1 e.2) ⊆
      D.forward ∪ D.forward.image Prod.swap := by
    rintro ⟨a,b⟩ e
    have v : D.edge a b := (mem_filter.mp e).2
    rcases (D.inj.ne v.1).lt_or_gt with t|t
    · exact mem_union_left _ (mem_filter.mpr ⟨mem_univ _,t,v⟩)
    exact mem_union_right _ (mem_image.mpr
      ⟨(b,a),mem_filter.mpr ⟨mem_univ _,t,v.symm⟩,rfl⟩)
  refine (card_le_card sub).trans ((card_union_le _ _).trans ?_)
  have q := D.forward_le
  have r : (D.forward.image Prod.swap).card ≤ D.forward.card := card_image_le
  omega
end Frame

end
end EpsNets3D.Transversals.Diagram

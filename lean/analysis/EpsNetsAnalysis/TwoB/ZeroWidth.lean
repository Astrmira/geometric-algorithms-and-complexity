module

public import EpsNetsAnalysis.TwoB.DiskPlan

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


open Upper
variable {l h ε : ℝ}

/-- 桶宽恰为零。一个常数同时适用于所有共同轴比。 -/
theorem single_ratio_upper (hl : 0 < l) (ep : 0 < ε) (S : Finset Pt) (s : S.Nonempty) :
    ∃ N, StrongNetAtLeast (windowHit (l := l) (h := l)) ε S N ∧
      ε*N.card ≤ (diskCost:ℝ) := by
  have n : 0 < Fintype.card ↥S := by rw [Fintype.card_coe]; exact card_pos.mpr s
  let q : ↥S → Pt := Subtype.val
  obtain ⟨T,m,b⟩ := all_queries (rescale l ∘ q) ε diskCost Round
    (fun _ _ E c r => disk_epsilon _ E c r n ep)
  refine ⟨T.image Subtype.val,⟨?_,?_⟩,by rwa [card_image_of_injective _ Subtype.val_injective]⟩
  · intro x a
    obtain ⟨z,_,rfl⟩ := mem_image.mp a
    exact z.property
  · rintro ⟨E,c⟩ a
    have u : Round (rescaleE l hl E.val) := by
      change E.val.a/l = E.val.b
      rw [div_eq_iff hl.ne',mul_comm]
      exact le_antisymm E.property.2 E.property.1
    have g := rescale_rows q hl (E := E.val) (m _ u)
    obtain ⟨x,y,v⟩ := g c (by rw [Fintype.card_coe]; unfold q; rw [count_subtype]; exact a)
    exact ⟨x.val,mem_image_of_mem _ y,v⟩

def post (i : ℕ) : Pt := (0,i)

def needle (hl : 0 < l) (i : ℕ) : Window l l :=
  ⟨⟨0,i,l,1,hl,zero_lt_one⟩,by simp⟩

theorem at_post (hl : 0 < l) (i j : ℕ) : (needle hl i).val.contains (post j) ↔ j = i := by
  rw [← radial_lt]
  simp only [needle,post,radialSq,sub_self,zero_div,div_one]
  constructor
  · intro h
    rcases lt_trichotomy j i with r|r|r
    · have b : (j:ℝ)+1 ≤ i := by exact_mod_cast r
      nlinarith
    · exact r
    · have b : (i:ℝ)+1 ≤ j := by exact_mod_cast r
      nlinarith
  · rintro rfl
    norm_num

/-- 对所有正的单一轴比，整数网格上的单点查询给出线性下界。 -/
theorem single_ratio_lower (hl : 0 < l) (ep : 0 < ε) (eu : ε < 1) :
    ∃ S : Finset Pt, S.Nonempty ∧
      ∀ N, StrongNet (fun E : Window l l => E.val.contains) ε S N → 1/4 ≤ ε*N.card := by
  obtain ⟨k,hk,b,u⟩ := fit_small ep eu
  let S := (range k).image post
  have inj : Function.Injective post := by
    intro i j e
    exact Nat.cast_injective (R := ℝ) (congrArg Prod.snd e)
  have sz : S.card = k := by unfold S; rw [card_image_of_injective _ inj,card_range]
  refine ⟨S,card_pos.mp (by omega),?_⟩
  intro N h
  have sub : S ⊆ N := by
    intro x hx
    obtain ⟨i,hi,rfl⟩ := mem_image.mp hx
    have q : 0 < (S.filter (needle hl i).val.contains).card :=
      card_pos.mpr ⟨_,mem_filter.mpr ⟨mem_image_of_mem _ hi,(at_post hl i i).mpr rfl⟩⟩
    obtain ⟨z,hz,m⟩ := h.2 (needle hl i) (by
      rw [sz]
      exact u.trans_le (by exact_mod_cast q))
    obtain ⟨j,_,rfl⟩ := mem_image.mp (h.1 hz)
    exact (at_post hl i j).mp m ▸ hz
  rw [show N = S from Subset.antisymm h.1 sub,sz]
  exact b

def LinearWindow (l h : ℝ) :=
  ∃ C ε₀ : ℝ, 0 < ε₀ ∧ ∀ ε : ℝ, 0 < ε → ε < ε₀ → ε < 1 →
    ∀ S : Finset Pt, S.Nonempty →
      ∃ N, StrongNetAtLeast (fun E : Window l h => E.val.contains) ε S N ∧
        (N.card:ℝ) ≤ C/ε

/-- 线性强网在非空有界闭轴比区间上成立当且仅当该区间退化为单点。 -/
theorem interval_dichotomy (hl : 0 < l) (lh : l ≤ h) : LinearWindow l h ↔ l = h := by
  constructor
  · intro u
    exact lh.eq_or_lt.elim id (fun e => (full_two_b_false hl e u).elim)
  rintro rfl
  refine ⟨diskCost,1,zero_lt_one,?_⟩
  intro ε ep _ _ S n
  obtain ⟨N,⟨s,g⟩,b⟩ := single_ratio_upper hl ep S n
  refine ⟨N,⟨s,?_⟩,(le_div_iff₀ ep).mpr (by rwa [mul_comm])⟩
  intro E e
  have v : windowHit (h := l) (l := l) (E,false) = E.val.contains :=
    funext fun p => propext (radial_lt _ _)
  obtain ⟨p,m,x⟩ := g (E,false) (by rwa [v])
  exact ⟨p,m,(radial_lt _ _).mp x⟩

end
end EpsNets3D.TwoB

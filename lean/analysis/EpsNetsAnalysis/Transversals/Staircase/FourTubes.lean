module

public import EpsNetsAnalysis.Transversals.Staircase.CoreTubes

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

variable {E G I : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    [NormedAddCommGroup G] [InnerProductSpace ℝ G] [FiniteDimensional ℝ G]
    {X : I → E} {V : I → G} {w B σ s : ℝ} {a b c d e : I}

-- 五个目标的隔离因子可以各自选取不同的配对。
theorem five_impossible (H : Evaluates X V B) (hrank : NearSpace V 4 σ)
    (hσ : 0 ≤ σ) (hB : 0 ≤ B) (hw : 0 ≤ w) (had : 30*B*σ ≤ w^2)
    (ha : w/2 < ht X a b e) (hb : w/2 < ht X b a e)
    (ha' : w/3 < ht X a c d) (hb' : w/3 < ht X b c d)
    (hc : (w/2 < ht X c a e ∧ w/3 < ht X c b d) ∨
          (w/2 < ht X c b e ∧ w/3 < ht X c a d))
    (hd : (w/2 < ht X d a e ∧ w/3 < ht X d b c) ∨
          (w/2 < ht X d b e ∧ w/3 < ht X d a c))
    (he : w < ht X e a b) (he' : w < ht X e c d) : False := by
  apply impossible_set H hrank ![a,b,c,d,e] (by decide) (by decide) hσ hB had
  intro k
  fin_cases k
  · exact ⟨b,e,c,d,sixth_product hw ha ha',by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
  · exact ⟨a,e,c,d,sixth_product hw hb hb',by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
  · rcases hc with ⟨h,h'⟩ | ⟨h,h'⟩
    · exact ⟨a,e,b,d,sixth_product hw h h',by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
    · exact ⟨b,e,a,d,sixth_product hw h h',by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
  · rcases hd with ⟨h,h'⟩ | ⟨h,h'⟩
    · exact ⟨a,e,b,c,sixth_product hw h h',by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
    · exact ⟨b,e,a,c,sixth_product hw h h',by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
  · have h : w/2 < ht X e a b := by linarith
    have h' : w/3 < ht X e c d := by linarith
    exact ⟨a,b,c,d,sixth_product hw h h',by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩

def TubeCover (X : I → E) (w : ℝ) : Prop :=
  ∃ a b c d u v y z : I, ∀ i, ht X i a b ≤ w ∨ ht X i c d ≤ w ∨
    ht X i u v ≤ w ∨ ht X i y z ≤ w

theorem four_tubes [Fintype I] [Nonempty I] (H : Evaluates X V B)
    (hrank : NearSpace V 4 σ) (hσ : 0 ≤ σ) (hB : 0 ≤ B) (hw : 0 ≤ w)
    (had : 30*B*σ ≤ w^2) : TubeCover X w := by
  obtain ⟨a,b,c,hm,hh⟩ := peak X
  by_cases hl : ht X c a b ≤ w
  · exact ⟨a,b,a,b,a,b,a,b,fun i => Or.inl ((hh i).trans hl)⟩
  have hc := lt_of_not_ge hl
  have hs := peak_pos hw hc hm
  by_cases ht' : ∀ i, ht X i a b ≤ w ∨ ht X i a c ≤ w ∨ ht X i b c ≤ w
  · refine ⟨a,b,a,c,b,c,a,b,fun i => ?_⟩
    exact (ht' i).imp_right (fun t => t.imp_right Or.inl)
  push Not at ht'
  obtain ⟨d,hd,hd1,hd2⟩ := ht'
  obtain ⟨p,hp,hdp⟩ := farther X c a b
  obtain ⟨q,hq,hdq⟩ := farther X d a b
  obtain ⟨hca,ha⟩ := robust_side hw hc (hh d) hd1
  have hflip (i : I) : ht X i b a = ht X i a b := altitude_flip _ _ _
  obtain ⟨hcb,hb⟩ := robust_side hw (show w < ht X c b a by rw [hflip]; exact hc)
    (show ht X d b a ≤ ht X c b a by rw [hflip,hflip]; exact hh d) hd2
  refine ⟨a,b,c,d,p,c,q,d,fun e => ?_⟩
  by_contra! hg
  obtain ⟨he,he',hec,hed⟩ := hg
  obtain ⟨hea,heb⟩ := both_ends hw he hm
  have hce := far_end hw hs hec hdp (hm e p)
  have hde := far_end hw hs hed hdq (hm e q)
  apply five_impossible H hrank hσ hB hw had (a:=a) (b:=b) (c:=c) (d:=d) (e:=e)
    (by linarith) (by linarith) ha hb _ _ he he'
  · rcases hp with rfl | rfl
    · exact Or.inl ⟨hce,hcb⟩
    · exact Or.inr ⟨hce,hca⟩
  · rcases hq with rfl | rfl
    · exact Or.inl ⟨hde,by linarith⟩
    · exact Or.inr ⟨hde,by linarith⟩

end
end EpsNets3D.Transversals.Staircase
